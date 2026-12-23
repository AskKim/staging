# Held patch for SEC-FIX-ZIP-HEADER-1, engine side. Not landed yet.

Why it is held: A3-5 reads `@askkim/offline-pwa-engine` from the npm tarball, so the fix must land in
`AskKim/offline-pwa-engine`, get a version bump, and be published before A3-5 can take it. Publishing
is Kim's call, so the patch waits here.

Status: BLOCKED at step 3_run (`Run the focused sanitization and archive test files, npx tsc --noEmit, npm run verify:gates`) on the engine publish. Exact step: commit and test this patch on `AskKim/offline-pwa-engine` main, bump `packages/engine/package.json` from `0.1.0-alpha.3` to `0.1.0-alpha.4`, publish a GitHub Release (which runs `.github/workflows/npm-publish.yml`) or run that workflow by hand with `dry_run` off.

State of the patch: applied and tested in a clean clone of engine `a4d11ac` with fflate 0.8.4.
`npx vitest run src/engine/__tests__/engineTailResiduals.test.ts src/features/backup-vault/__tests__/portableVaultCaps.test.ts src/engine/__tests__/archiveAndCsvUtilsRefusals.test.ts` passed 54/54 (0.9 s),
`npx tsc --noEmit` clean, `npm run verify:gates` passed all four checks.

Next steps when Kim says go: commit and test to engine main, bump `packages/engine/package.json`
to `0.1.0-alpha.4`, publish via GitHub Release or run `.github/workflows/npm-publish.yml` by hand with `dry_run` off, then send A3-5 SEC-FIX-ZIP-HEADER-1 part two: submodule bump, dependency and lockfile bump, focused ZIP/archive tests, `npx tsc --noEmit`, `npm run verify:gates`, and the report page update.

```diff
diff --git a/src/engine/__tests__/engineTailResiduals.test.ts b/src/engine/__tests__/engineTailResiduals.test.ts
index 666bb22..ff43b0c 100644
--- a/src/engine/__tests__/engineTailResiduals.test.ts
+++ b/src/engine/__tests__/engineTailResiduals.test.ts
@@ -141,6 +141,28 @@ describe('safeUnzipArchive refusals', () => {
     ).toThrow('expands beyond the 10 B safety limit');
   });
 
+  it('refuses a forged entry size that hides clipped or extra bytes, and still unpacks a normal archive', () => {
+    const content = new Uint8Array(4096);
+    const bytes = archive({ 'backup.json': content });
+    const forged = bytes.slice();
+    const view = new DataView(forged.buffer, forged.byteOffset, forged.byteLength);
+    // Local header: uncompressed size is at offset 22; central directory header at +24.
+    expect(view.getUint32(0, true)).toBe(0x04034b50);
+    const compressedSize = view.getUint32(18, true);
+    const centralOffset =
+      30 + view.getUint16(26, true) + view.getUint16(28, true) + compressedSize;
+    expect(view.getUint32(centralOffset, true)).toBe(0x02014b50);
+    view.setUint32(22, 1000, true);
+    view.setUint32(centralOffset + 24, 1000, true);
+
+    expect(() => safeUnzipArchive(forged, { archiveName: 'herd.zip' })).toThrow(
+      'Entry "backup.json" inside "herd.zip" is damaged: its size does not match its header. Check the backup file.'
+    );
+
+    const normal = safeUnzipArchive(bytes, { archiveName: 'herd.zip' });
+    expect(normal['backup.json'].byteLength).toBe(content.byteLength);
+  });
+
   it('returns only the entries the caller asks for', () => {
     const bytes = archive({
       'animals.json': strToU8('[]'),
diff --git a/src/engine/primitives/sanitization.ts b/src/engine/primitives/sanitization.ts
index 605919d..fc8614e 100644
--- a/src/engine/primitives/sanitization.ts
+++ b/src/engine/primitives/sanitization.ts
@@ -11,7 +11,7 @@
  * Zero DOM, zero Node built-ins, zero domain terminology.
  */
 
-import { unzipSync } from 'fflate';
+import { Unzip, UnzipInflate, UnzipPassThrough } from 'fflate';
 import { sanitizePlainText } from '../codecs/csvCells';
 
 export { sanitizeCsvFormulaCell, sanitizePlainText } from '../codecs/csvCells';
@@ -208,60 +208,119 @@ export function safeUnzipArchive(
 
   let entryCount = 0;
   let declaredTotalBytes = 0;
+  let actualTotalBytes = 0;
+  const sanitizedMap: Record<string, Uint8Array> = Object.create(null);
+
+  class ZipRefusalError extends Error {}
+  const entryDamagedMessage = (entryName: string): string =>
+    `Entry "${sanitizeSingleLineText(entryName, 120)}" inside "${archiveName}" is damaged: its size does not match its header. Check the backup file.`;
+
+  const entries: Array<{
+    name: string;
+    declaredSize: number;
+    actualSize: number;
+    ended: boolean;
+  }> = [];
 
-  let unzipped: Record<string, Uint8Array>;
   try {
-    unzipped = unzipSync(bytes, {
-      filter(file) {
-        entryCount++;
-        if (entryCount > maxEntries) {
-          throw new Error(
-            `ZIP archive "${archiveName}" contains more than ${maxEntries.toLocaleString('en-US')} entries and was rejected to prevent resource exhaustion.`
-          );
+    const unzip = new Unzip();
+    unzip.register(UnzipPassThrough);
+    unzip.register(UnzipInflate);
+    unzip.onfile = (file) => {
+      entryCount++;
+      if (entryCount > maxEntries) {
+        throw new ZipRefusalError(
+          `ZIP archive "${archiveName}" contains more than ${maxEntries.toLocaleString('en-US')} entries and was rejected to prevent resource exhaustion.`
+        );
+      }
+      const declaredSize = Number(file.originalSize) || 0;
+      if (declaredSize > maxEntryBytes) {
+        throw new ZipRefusalError(
+          `Entry "${sanitizeSingleLineText(file.name, 120)}" inside "${archiveName}" expands to ${formatReadableByteLimit(declaredSize)}, exceeding the ${formatReadableByteLimit(maxEntryBytes)} per-file limit.`
+        );
+      }
+      declaredTotalBytes += declaredSize;
+      if (declaredTotalBytes > maxTotalUncompressedBytes) {
+        throw new ZipRefusalError(
+          `ZIP archive "${archiveName}" expands beyond the ${formatReadableByteLimit(maxTotalUncompressedBytes)} safety limit.`
+        );
+      }
+      const keep = entryFilter ? Boolean(entryFilter(file.name)) : true;
+      const state = { name: file.name, declaredSize, actualSize: 0, ended: false };
+      entries.push(state);
+      const chunks: Uint8Array[] = [];
+      file.ondata = (_err, data, final) => {
+        if (_err) throw _err;
+        if (data && data.byteLength > 0) {
+          state.actualSize += data.byteLength;
+          if (state.actualSize > maxEntryBytes) {
+            throw new ZipRefusalError(
+              `Entry "${sanitizeSingleLineText(file.name, 120)}" inside "${archiveName}" exceeds the ${formatReadableByteLimit(maxEntryBytes)} decompressed file limit.`
+            );
+          }
+          if (state.actualSize > declaredSize) {
+            throw new ZipRefusalError(entryDamagedMessage(file.name));
+          }
+          if (keep) chunks.push(data);
         }
-        const declaredSize = Number(file.originalSize) || 0;
-        if (declaredSize > maxEntryBytes) {
-          throw new Error(
-            `Entry "${sanitizeSingleLineText(file.name, 120)}" inside "${archiveName}" expands to ${formatReadableByteLimit(declaredSize)}, exceeding the ${formatReadableByteLimit(maxEntryBytes)} per-file limit.`
-          );
+        if (final) {
+          state.ended = true;
+          if (state.actualSize !== declaredSize) {
+            throw new ZipRefusalError(entryDamagedMessage(file.name));
+          }
+          if (keep && isSafeRecordKey(file.name)) {
+            actualTotalBytes += state.actualSize;
+            if (actualTotalBytes > maxTotalUncompressedBytes) {
+              throw new ZipRefusalError(
+                `ZIP archive "${archiveName}" decompressed to more than ${formatReadableByteLimit(maxTotalUncompressedBytes)} and was rejected.`
+              );
+            }
+            const out = new Uint8Array(state.actualSize);
+            let at = 0;
+            for (const chunk of chunks) {
+              out.set(chunk, at);
+              at += chunk.byteLength;
+            }
+            sanitizedMap[file.name] = out;
+          }
         }
-        declaredTotalBytes += declaredSize;
-        if (declaredTotalBytes > maxTotalUncompressedBytes) {
-          throw new Error(
-            `ZIP archive "${archiveName}" expands beyond the ${formatReadableByteLimit(maxTotalUncompressedBytes)} safety limit.`
-          );
-        }
-        return entryFilter ? Boolean(entryFilter(file.name)) : true;
-      },
-    });
-  } catch (err) {
-    if (
-      err instanceof Error &&
-      (err.message.includes('limit') || err.message.includes('entries'))
-    ) {
-      throw err;
+      };
+      file.start();
+    };
+    unzip.push(bytes, true);
+    for (const entry of entries) {
+      if (!entry.ended || entry.actualSize !== entry.declaredSize) {
+        throw new ZipRefusalError(entryDamagedMessage(entry.name));
+      }
     }
+  } catch (err) {
+    if (err instanceof ZipRefusalError) throw err;
     throw new Error(
       `Could not open ZIP archive "${archiveName}". Ensure the file is a valid, uncorrupted .zip archive.`
     );
   }
 
-  let actualTotalBytes = 0;
-  const sanitizedMap: Record<string, Uint8Array> = Object.create(null);
-  for (const [entryPath, entryBytes] of Object.entries(unzipped)) {
-    if (!isSafeRecordKey(entryPath)) continue;
-    if (entryBytes.byteLength > maxEntryBytes) {
-      throw new Error(
-        `Entry "${sanitizeSingleLineText(entryPath, 120)}" inside "${archiveName}" exceeds the ${formatReadableByteLimit(maxEntryBytes)} decompressed file limit.`
-      );
+  // The streaming reader ignores the ZIP footer, so a valid empty archive is the only case with
+  // no local entries and a footer at the end; anything else with no entry is not a ZIP.
+  if (entryCount === 0) {
+    const min = Math.max(0, bytes.byteLength - 65557);
+    let hasEndRecord = false;
+    for (let i = bytes.byteLength - 22; i >= min; i--) {
+      if (
+        bytes[i] === 0x50 &&
+        bytes[i + 1] === 0x4b &&
+        bytes[i + 2] === 0x05 &&
+        bytes[i + 3] === 0x06
+      ) {
+        hasEndRecord = true;
+        break;
+      }
     }
-    actualTotalBytes += entryBytes.byteLength;
-    if (actualTotalBytes > maxTotalUncompressedBytes) {
+    if (!hasEndRecord) {
       throw new Error(
-        `ZIP archive "${archiveName}" decompressed to more than ${formatReadableByteLimit(maxTotalUncompressedBytes)} and was rejected.`
+        `Could not open ZIP archive "${archiveName}". Ensure the file is a valid, uncorrupted .zip archive.`
       );
     }
-    sanitizedMap[entryPath] = entryBytes;
   }
 
   return sanitizedMap;
```
