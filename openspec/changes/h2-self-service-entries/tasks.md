## 1. Review gates

- [ ] 1.1 Record in proposal.md that merging H2 batch 1's proposals pull request approved this change, with the review's answers to Q1 to Q3 and any change it asked for (ADR 0018); verify with `openspec validate h2-self-service-entries`

## 2. Contracts and Tournaments

- [ ] 2.1 `TournamentEntryTermsChanged` optional `Visibility`, `Title`, `PlannedStartAt`, `TimeZone`, `Venue`; Tournaments publishes them when they change (design D-5)
- [ ] 2.2 One-off host command that republishes the terms of every published tournament; run on `preview` and `main` and recorded in design.md

## 3. Registration

- [ ] 3.1 `Entry` participant and alias with the check constraint; `Field.Apply`, `CancelOwn`, `Reject`; causes `Participant` and `Rejected`; domain tests for the race, repeats and promotion (D-1 to D-3)
- [ ] 3.2 Participant endpoints and `ParticipantAccess` with its architecture test; admin reject endpoint; migration (D-4)
- [ ] 3.3 API tests against PostgreSQL for every `participant-entries` and modified `guest-entries` scenario, including two concurrent applications for one slot and a private tournament answered as not found
- [ ] 3.4 ADR 0017 inventory rows; `EntryCancelled` causes documented
- [ ] 3.5 Regenerate Wolverine code (`codegen write`) and the OpenAPI documents and clients (`pnpm api:generate`); CI drift checks pass

## 4. Applications

- [ ] 4.1 Public tournament page next-action area with each state of D-6, the cancel confirmation and lost-response recovery
- [ ] 4.2 Admin entries page: Account label, Reject and its dialog, Rejected cause (D-7)
- [ ] 4.3 Vitest for each Visual input state and `axe-core`; lint and boundary checks pass

## 5. End-to-end journey and seeds

- [ ] 5.1 `tools/Herald.Seed`: an open individual tournament with one free slot and one with manual admission
- [ ] 5.2 Journey 33; the suite passes
- [ ] 5.3 Test script in `e2e/scripts/` (seeded data, `scriptPersona`) with a screenshot per step: sign in to apply, apply, admitted, waiting, cancel confirmation, promoted, rejected, admin entries with participant entries

## 6. Validation and completion

- [ ] 6.1 `covers` markers for every scenario this change adds; `node scripts/spec-coverage.mjs` passes
- [ ] 6.2 Full run (`scripts/check all` and the e2e suite); record in design.md
- [ ] 6.3 Capture the Visual input states at 1440 and 390 px, compare with the prototypes and record the differences in design.md
- [ ] 6.4 Docs: visual direction §8 and §9.4, herald-reviewer review of the diff; sync the specs and archive the change in the slice's pull request
