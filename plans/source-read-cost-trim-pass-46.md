# Source read-cost trim, pass 46

- [ ] Split `src/components/external-importer/ImportReviewSection.tsx` into a thin entry and one sibling module in the same `ir` chunk. Keep export names, export order, prop contract and import path. Prove old/new DOM output across empty, one row, many rows, warnings and error state. Update inventory and generated docs. Run gates and land through the Merge Train.
