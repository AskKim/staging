# Staging

`AskKim/staging` is a public staging shelf, not the record of truth. Nothing here lands by itself.

## A staging job

Each job gets its own folder, `staging/<job>/`. The folder holds the job's files and one `MANIFEST.md`. The manifest lists each source path, its exact destination path in `AskKim/A3-5`, and any small exact edits.

A chat is told to read the manifest, copy the files to their destinations, make the written edits, run the checks and land through the merge train.

Staging works best with a `WO:` brief. The work-order reply names the work order and says complete, and the landing chat then places the files.

## Copied means deleted

A staged job folder is deleted as soon as its files are copied where they belong. Staging is a short-lived shelf, not history. Do not keep a folder because it might be useful later.

## What goes in staging

- **Use staging:** Finished, untested files waiting to land that an assistant can author completely with no testing. Examples are findings, wording sheets, images, a manifest, a decision record and a full work order. The chat does no exploring or writing. It reads one manifest, copies the files, applies the written edits, runs checks and lands. Living docs and ideas are not staging jobs: they go directly in `AskKim/buffy`.
- **Neutral:** The chat must read the repo anyway. This covers a file that is trivial to write but where the chat must read the repo to place it, or a one-line string change inside a file it must also test and re-lock. Do not add the `staging` step; keep the brief small.
- **Never use staging:** Work that must run or be seen, or that is not public. This covers code, tests, layout, gates, locks, `App.tsx`, merge-train runs, deploy files, ceilings, and anything private or from a keeper. An untested code patch from staging costs the chat more time than writing it fresh.

## Split a mixed bundle

One packet, one destination. When a job holds both buffy edits and files waiting to land in A3-5, split it before you write it down. Do the buffy edits yourself, straight in `AskKim/buffy`, with your own GitHub tools. Put only the A3-5 files in the packet. Bundling work to be efficient is a fair instinct, and a packet that needs two different landers costs the landing chat more time than splitting it would have.

## Public limit

Nothing private, nothing from a keeper, no real herd data, no secret and no contact details. Private material goes to `AskKim/pedigree-private` under "in is free, out is her word".

## Where things live

- `AskKim/A3-5` — the public record of truth; it lands only through the merge train.
- `AskKim/buffy` — living, non-load-bearing docs and ideas; assistants edit it directly.
- `AskKim/staging` — the public staging shelf.
- `AskKim/pedigree-private` — the private shelf.
