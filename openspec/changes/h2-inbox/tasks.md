## 1. Review gates

- [ ] 1.1 Record in proposal.md that merging H2 batch 1's proposals pull request approved this change, with the review's answers to Q1 and Q2 and any change it asked for (ADR 0018); verify with `openspec validate h2-inbox`

## 2. Notifications module

- [ ] 2.1 `Herald.Notifications` from the module template: schema, migration, host registration, architecture tests (design D-1)
- [ ] 2.2 `ParticipantId` on `EntryAdmitted` and `EntryCancelled`, set by Registration
- [ ] 2.3 Consumers of `EntryAdmitted`, `EntryCancelled` and `TournamentEntryTermsChanged` with deduplication (D-2); tests for every kind, a redelivered event and an event without a participant
- [ ] 2.4 Participant endpoints (D-3); API tests against PostgreSQL for every `participant-notices` scenario, including another person's notice answered as not found
- [ ] 2.5 Regenerate Wolverine code (`codegen write`) and the OpenAPI documents and clients (`pnpm api:generate`); CI drift checks pass

## 3. Public application

- [ ] 3.1 Header Notices link with the unread count; `/me/notices` (client-rendered) with its states (D-4)
- [ ] 3.2 Vitest for each Visual input state and `axe-core`; lint and boundary checks pass

## 4. End-to-end journey and seeds

- [ ] 4.1 `tools/Herald.Seed`: a participant promoted from the waiting list and one rejected, through the endpoints
- [ ] 4.2 Journey 35; the suite passes
- [ ] 4.3 Test script in `e2e/scripts/` (seeded data, `scriptPersona`) with a screenshot per step: unread count, notices, opened notice's tournament, all read, empty

## 5. Validation and completion

- [ ] 5.1 `covers` markers for every scenario this change adds; `node scripts/spec-coverage.mjs` passes
- [ ] 5.2 Full run (`scripts/check all` and the e2e suite); record in design.md
- [ ] 5.3 Capture the Visual input states at 1440 and 390 px, compare with the prototypes and record the differences in design.md
- [ ] 5.4 Docs: ADR 0017 (module created, consumers in the inventory), visual direction §8 and §9.4, herald-reviewer review of the diff; sync the specs and archive the change in the slice's pull request
