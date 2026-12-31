# Empty states look — 2026-12-31

**Repo:** AskKim/A3-5, branch main, commit fb0a4ef40bd7f798123ba8b875d4632ec36f7a19.
**Shape:** Idle work shape 4, "Every empty state".
**Rule used:** A failing empty state does not say why it is empty and what to do next. A concrete next action in the same empty block (button, link, or sentence naming where to go) passes; a lone status line or a filter message with no clear/reset step fails.
**Method:** Read every route screen, sheet, dialog, tab and panel that can render an empty list, table, search or filter, plus the installed plugin wrappers they use. No screenshots. No app files changed.
**Result:** 23 findings: 19 keeper-facing, 4 Admin/Developer tooling.

## Keeper-facing findings

1. Shows, Show-Table Mode (show chosen, no animals entered). Words: `No animals are entered in {showTableShow.name} yet.` File: `src/components/ShowsScreen.tsx:450`. Missing: no next step. It does not say to press Results/Edit Show to enter animals.

2. Feed Run List sheet, empty list. Words: `No low-stock feed or pinned Memo items yet.` Files: `src/domain/feedShoppingList.ts:16`; shown at `src/components/FeedRunListSheet.tsx:137`. Missing: no next step or route.

3. Judge's Notebook, Shows & Bids, search/filter with no matches. Words: `No matching judging shows or bids yet`. File: `src/components/judge/JudgeShowsTab.tsx:230-245`. Missing: filter misses say "your first" and offer an add button instead of clearing the filters.

4. Judge's Notebook, Expenses, filter with no matches. Words: `No judging expenses logged in this filter`. File: `src/components/judge/JudgeExpensesTab.tsx:160-167`. Missing: no clear/reset step or "choose All Categories".

5. Judge's Notebook, Host Clubs, search with no matches. Words: `No host clubs saved yet`. File: `src/components/judge/JudgeClubsTab.tsx:81-96`. Missing: a search miss wrongly says no clubs are saved and offers `Add First Club`.

6. Mileage & Tax, Trips list, filter with no matches. Words: `No mileage logs match the current filter.` File: `src/components/mileageTax/MileageTripList.tsx:64-83`. Missing: no clear-filter sentence or button.

7. Mileage & Tax, Favorite trips card. Words: `No favorite trips saved yet.` File: `src/components/MileageTaxPanel.tsx:79`. Missing: no next step, and no control saves a favorite trip.

8. Today's Wrap-Up sheet, quiet day / empty groups. Words: `Quiet day in the barn`; `No weights logged today.` and the other group lines. File: `src/components/DailyBarnWrapUpSheet.tsx:149,155,160,165,170,178`. Missing: bare status lines with no next step.

9. Breeding, Nestboxes Needed This Month. Words: `No active breedings due in {yearMonth}.` File: `src/components/breeding/NestboxPlannerStrip.tsx:87`. Missing: no next step.

10. Animal profile, Timeline, category filter with no matches. File: `src/components/herd/AnimalTimelineSection.tsx:159-164`. Missing: no "choose All categories" line on a filter miss.

11. Founder & Heritability, founder ledger status filter. File: `src/components/FounderAndHeritabilityPanel.tsx:776-779`. Missing: names the filter but gives no All/clear step.

12. Founder & Heritability, Genetic Diversity readout. Words: `No founder data.` File: `src/components/FounderAndHeritabilityPanel.tsx:615`. Missing: does not say why data is missing or what to do.

13. Genetics Lab, Test Candidates list. File: `src/components/GeneticsScreen.tsx:131`. Missing: says why the list is empty but not what to do next.

14. Economics, Processing tab, cause of loss trend. File: `src/components/economics/ProcessingTab.tsx:448-451`. Missing: no next step or pointer to where a loss is recorded.

15. Reports, cause of loss trend. File: `src/components/ReportsScreen.tsx:332-335`. Missing: same lone status.

16. Client CRM, Waitlist match panel. File: `src/components/client-crm/WaitlistTab.tsx:175-178`. Missing: no next step and no reset control for "these criteria".

17. Personal Journal, linked animals list. File: `src/components/journal/JournalEditorAttachments.tsx:66-69`. Missing: no note telling the keeper to add an animal in Herd.

18. Feed, recall exposure modal, no intakes. File: `src/components/feed-ledger/FeedRecallExposureModal.tsx:142-145`. Missing: no next step and no note that missing intakes hide exposure.

19. Feed, Inventory tab, filter with no matches. Words: `No feed batches match your filter`. File: `src/components/feed-ledger/FeedLedgerInventoryTab.tsx:161-171`. Missing: no clear/reset filter step.

## Admin / Developer tooling findings

20. Admin, module maintenance status filter. File: `src/components/ModuleMaintenanceSection.tsx:359-363`. Missing: no next step to switch the filter.

21. Admin/Developer, UI item switches filter. File: `src/components/UiItemSwitchesSection.tsx:111-118`. Missing: filtered branch gives no next step.

22. Developer, diagnostics log viewer filter. File: `src/components/diagnostics/DiagnosticsLogViewer.tsx:168-171`. Missing: no next step to change or clear the filter.

23. Admin, Prompts Directory search with no matches. File: `src/components/PromptsDirectoryScreen.tsx:467-469,500-502`. Missing: no clear-search instruction.

The full line-by-line wording and file lines for each finding are in the chat turn that produced this report on 2026-12-31; this file keeps the findings, the exact words and the files.
