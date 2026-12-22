# Decision: CSV header wording (2026-12-22)

**Made by:** Nora (Buffy E), at Kim's word on 2026-12-22: "you're perfectly able to solve that".

**Question:** the roster CSV header writes `Tattoo_ID`, `Sire_Tattoo_ID` and `Dam_Tattoo_ID`, while the app labels the rabbit field **Ear Number** (W3-1, B5). B6 and B7 left the wording with Kim.

**Decision:** keep the header exactly as it is. Add one plain-English sentence to the existing System Backup copy beside Herd (.CSV) in `src/components/hub/HubBackupPanel.tsx`: "In the Herd (.CSV) file, Tattoo_ID is the Ear Number for rabbits; the column names stay the same so saved spreadsheets keep working."

**Why:** the header is a file contract. The app's own CSV round trip, keeper spreadsheets and any saved import mappings already use those three names. Renaming would break files keepers hold, to change a word that one sentence explains. No migration, no importer change, no new control.

**Follow-up:** one small work order, copy only: `src/components/hub/HubBackupPanel.tsx` plus any test that pins that paragraph.
