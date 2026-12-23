# Held patch for SEC-FIX-PDF-FLATE-1, engine side. Not landed yet.

Why it is held: A3-5 reads `@askkim/offline-pwa-engine` from the npm tarball, so the fix must land in
`AskKim/offline-pwa-engine`, get a version bump, and be published before A3-5 can take it. Publishing
is Kim's call, so the patch waits here.

State of the patch: applied and tested in a clean clone of engine `a4d11ac` with fflate 0.8.4.
`npx vitest run src/engine/__tests__/pdfDocumentExtractorArms.test.ts` passed 11/11 (1.4 s),
`npx tsc --noEmit` clean, `npm run verify:gates` passed all four checks. The new case adds about
1.2 s to that file because it compresses a 96 MB buffer; that cost is the fixture, not the fix.

Next steps when Kim says go: commit and test to engine main, bump `packages/engine/package.json`
to `0.1.0-alpha.4`, publish a GitHub Release (which runs `.github/workflows/npm-publish.yml`) or run
that workflow by hand with dry_run off, then send A3-5 SEC-FIX-PDF-FLATE-1 part two: submodule bump,
dependency and lockfile bump, PDF scan tests, `verify:gates`, report page update.

```diff
diff --git a/src/engine/__tests__/pdfDocumentExtractorArms.test.ts b/src/engine/__tests__/pdfDocumentExtractorArms.test.ts
index c8d6a5d..928f5a5 100644
--- a/src/engine/__tests__/pdfDocumentExtractorArms.test.ts
+++ b/src/engine/__tests__/pdfDocumentExtractorArms.test.ts
@@ -166,6 +166,23 @@ describe('Engine pdfDocumentExtractor arms', () => {
     expect(deflatePdf.errorMessage).toContain('No searchable text');
   });
 
+  it('refuses a small stream that would expand to many times the cap, for both wrappers', () => {
+    // F1 of the 2026-12-23 security audit: a few kilobytes of deflate can expand to far more
+    // than the 8 MB cap. The streaming inflater must stop at the cap instead of expanding it all.
+    const bomb = new Uint8Array(96 * 1024 * 1024);
+    const zlibPdf = extractPdfDocumentPages(
+      buildPdf(textPageObjects(latin1String(zlibSync(bomb)), '<< /Filter /FlateDecode >>'))
+    );
+    expect(zlibPdf.ok).toBe(false);
+    expect(zlibPdf.errorMessage).toContain('No searchable text');
+
+    const deflatePdf = extractPdfDocumentPages(
+      buildPdf(textPageObjects(latin1String(deflateSync(bomb)), '<< /Filter /FlateDecode >>'))
+    );
+    expect(deflatePdf.ok).toBe(false);
+    expect(deflatePdf.errorMessage).toContain('No searchable text');
+  }, 20_000);
+
   it('trims a carriage return before endstream', () => {
     const pdf = buildPdf([
       '/Type /Catalog',
diff --git a/src/engine/primitives/pdfDocumentExtractor.ts b/src/engine/primitives/pdfDocumentExtractor.ts
index dfffc39..0ac2e48 100644
--- a/src/engine/primitives/pdfDocumentExtractor.ts
+++ b/src/engine/primitives/pdfDocumentExtractor.ts
@@ -11,7 +11,7 @@
  * Zero DOM, zero Node built-ins, zero domain terminology.
  */
 
-import { inflateSync, unzlibSync } from 'fflate';
+import { Inflate, Unzlib } from 'fflate';
 import { sanitizePlainText } from './sanitization';
 
 export const MAX_PDF_SCAN_BYTES = 40 * 1024 * 1024;
@@ -68,24 +68,53 @@ function latin1ToBytes(str: string): Uint8Array {
   return out;
 }
 
+/**
+ * Feed one compressed stream through a streaming inflater and stop as soon as the output would
+ * pass the cap, so a small compressed stream cannot expand into more memory than we allow.
+ * Returns null when the stream is corrupt or over the cap; the cap is never exceeded.
+ */
+function inflateStreamBounded(rawStream: Uint8Array, format: 'zlib' | 'raw'): Uint8Array | null {
+  const chunks: Uint8Array[] = [];
+  let total = 0;
+  let overCap = false;
+  let failed = false;
+  const collect = (data: Uint8Array): void => {
+    if (overCap || failed) return;
+    if (total + data.byteLength > MAX_PDF_STREAM_UNCOMPRESSED_BYTES) {
+      overCap = true;
+      return;
+    }
+    if (data.byteLength > 0) {
+      chunks.push(data.slice());
+      total += data.byteLength;
+    }
+  };
+  try {
+    const stream = format === 'zlib' ? new Unzlib(collect) : new Inflate(collect);
+    const CHUNK = 16 * 1024;
+    for (let offset = 0; offset < rawStream.byteLength && !overCap; offset += CHUNK) {
+      const end = Math.min(rawStream.byteLength, offset + CHUNK);
+      stream.push(rawStream.subarray(offset, end), end === rawStream.byteLength);
+    }
+  } catch {
+    failed = true;
+  }
+  if (overCap || failed) return null;
+  const out = new Uint8Array(total);
+  let at = 0;
+  for (const chunk of chunks) {
+    out.set(chunk, at);
+    at += chunk.byteLength;
+  }
+  return out;
+}
+
 function tryDecompressFlate(rawStream: Uint8Array): Uint8Array | null {
   if (rawStream.byteLength === 0 || rawStream.byteLength > MAX_PDF_STREAM_UNCOMPRESSED_BYTES) {
     return null;
   }
-  try {
-    const out = unzlibSync(rawStream);
-    if (out.byteLength <= MAX_PDF_STREAM_UNCOMPRESSED_BYTES) return out;
-    return null;
-  } catch {
-    try {
-      const out = inflateSync(rawStream);
-      if (out.byteLength <= MAX_PDF_STREAM_UNCOMPRESSED_BYTES) return out;
-      return null;
-    } catch {
-      // Absence is the answer: corrupt zlib stream cannot be inflated.
-      return null;
-    }
-  }
+  // zlib first (with the 2-byte header), then raw deflate. Both stay under the output cap.
+  return inflateStreamBounded(rawStream, 'zlib') ?? inflateStreamBounded(rawStream, 'raw');
 }
 
 function unescapePdfLiteralString(raw: string): string {
```
