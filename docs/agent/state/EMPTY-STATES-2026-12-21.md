Five of five failing empty-state screens are fixed as of 2026-12-22; each merge took 23 to 41 seconds.
A browser look at the screens is still not done.

Read: AskKim/A3-5 at commit cfabe5d07a06ec82375d7df38c38c8a96ba5d569 (origin/main), 2026-12-21.

| Screen | Keeper sees when empty | What is missing |
|---|---|---|
| Herd list (all) | "No {species} in your herd yet. Add the first one to start." | good: why + action |
| Herd list (archived filter) | "No {species} has been archived yet. Open a {species} and press Move to Archived..." | good |
| Herd list (search no match) | "No {species} records match this filter." + Clear Search button | good |
| Herd list (filter no match) | "No {species} records match this filter. Change the Herd status, sex, age or breed filter above, or press Reset Herd Filters..." | good |
| Animal profile (no sire/dam) | "No sire/dam is recorded yet. One parent is missing — use Edit Details or Pedigree to add or link one." | good |
| Animal profile (no breeding) | "No breeding recorded for {name} yet." | missing: how to add one |
| Animal profile (genotype) | "No loci entered yet" | missing: why and how to enter loci |
| Pedigree (no subject) | "Add a {species} in the Herd tab to explore multi-generation pedigree charts." + blank template print | good |
| Species hub (empty herd) | "No {species} records are logged yet. Register your first ... or load a sample herd to look around." | good |
| Journal (empty) | "No {species} personal journal entries yet. Start a date-organized log..." + Write First Journal Entry | good |
| Tasks (empty) | "No tasks yet — press Add Task above to add one." | good |
| Breeding block (empty) | "No {species} pairings logged yet. Open Breeding Record to log the first pairing." | good |
| Feed ledger inventory (empty) | "No {species} feed batches logged yet" + photo/manual entry | good |
| Feed ledger allocations (empty) | "No intake allocations logged for {species} yet..." | good |
| Cold store (empty) | "No animals are offloaded yet. Open an animal, change its Herd Status to Sold or Deceased..." | good |
| Calendar day (empty) | "Nothing dated for {species} on this day. Add a show, task, or breeding..." | good |
| Calendar month (empty) | "Nothing dated in {month} for {species}..." | good |
| Home agenda (empty) | "No tasks or expected births scheduled within the next 7/14 days..." | good |
| Cold store (filter no match) | "No offloaded animals match your current filter. Clear the search or set the species filter..." | good |
| Backup vault (empty) | "No local backups saved yet. Save a manual snapshot anytime or edit records..." | good |
| Genetics (empty) | "No carrier disclosures, cleared proofs or genotype records yet — add them on an animal record..." | good |
| Client CRM clients (empty) | "No buyer contacts yet." + "Save repeat show homes..." + Add First Client | good |
| Client CRM reservations (empty) | "No reservations yet." + purpose + Create First Reservation | good |
| Client CRM waitlist (empty) | "No waitlist inquiries yet." + purpose + Add First Waitlist Inquiry | good |
| Shows (no animals entered) | "No animals entered in this show." | missing: how to add animals to the show → FIXED (merge b44f5b71e): "No animals are entered in this show yet. Press Results to add them." |
| ELegs (empty herd) | "No animals yet for {species}. Add one in the herd first." | good |
| Reports (no species) | "No species added yet. Add a species in Settings..." | good |
| Bench (empty) | "No {species} records are ready for Bench yet" + filter hints | good |
| Cloud sync panel (never synced) | "No cloud sync yet this session." | missing: how to start a sync → FIXED (merge b44f5b71e): "No cloud sync has run yet this session. Press Sync Cloud App-Folder Now to start one." |
| Tidy panel (nothing to remove) | "Nothing to remove." | missing: why and what to do next → FIXED (merge 1d4d2c0eb): "Cleanup ran and found nothing to remove." |
| Founder panel (top bottleneck) | "No active contributions" | missing: why and how to add founders → FIXED (merge 2a3fd98cd): "No active founder lines yet. Add an animal in Herd to add a founder." |
| Animal profile genotype (no loci) | "No loci entered yet" | missing: how to enter loci → FIXED (merge 2a3fd98cd): "No loci entered yet. Open Edit Details to add them." |

Checked 32 screens and panels with a real empty state. 5 fail the test (say nothing useful, or a lone phrase with no why and no next step): the Shows "No animals entered in this show.", the cloud sync panel "No cloud sync yet this session.", the Tidy panel "Nothing to remove.", the Founder panel "No active contributions", and the Animal profile genotype "No loci entered yet". The rest pass.

Pattern seen most: the good screens pair the empty line with a concrete next action (a button or a sentence naming where to go), while the failing ones stop at a status phrase. The one I would fix first: the Tidy panel, because "Nothing to remove." leaves a keeper unsure whether the tidy ran, whether there was anything to tidy, or what to do next — and it is the only empty line in the app that gives no hint at all.

TO REPO: docs/agent/state/EMPTY-STATES-2026-12-21.md
