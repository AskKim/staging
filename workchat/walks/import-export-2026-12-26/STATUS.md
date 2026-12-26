# Import / Export walk: status

Walk: 2026-12-26 01:03 CST, keeper build, 390 and 1280. Record: WALK.md in this folder.

## Done, on main (merge d1bcba9c8)

- [x] 1 Remove sample data now asks first: "Remove 293 sample animals, 3 breedings, 7 tasks and 1 photo? This cannot be undone." with Yes, delete and Keep.
- [x] 2 Remove sample data 157x44 and Keep sample animals 126x44 at both widths.
- [x] 3 Hub Settings 99x44 at 1280, 91x44 at 390.
- [x] 5 Samples lines no longer cut: clientWidth equals scrollWidth at 390 and 1280; Notes wraps; no sideways scroll.
- [x] 6 Calendar dialog controls all 44 px; card inside the 390 screen at x 16..374, y 63..781.
- [x] 8 Visible label is now "Keep sample animals" (126x44) and the accessible name is unchanged.

Checks on the landed tree: tsc PASS, 7 touched test files PASS plus check:boot-entry-lock, baseline 7418 PASS, gates PASS, chunks 4682.61 KiB, build 4682.61 KiB, gen-preflight --check PASS, landing-tree PASS.

## Open

- [ ] 4 Printable Binder pages checkbox promises pages the keeper build cannot write. Needs Kim's call with the other hidden-module owner calls.
- [x] 7 Closed by ruling: disabled controls are exempt from the 4.5:1 contrast rule. No fix.

Delete this folder once Kim has looked.
