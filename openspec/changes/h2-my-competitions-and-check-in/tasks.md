## 1. Review gates

- [ ] 1.1 Record in proposal.md that merging H2 batch 1's proposals pull request approved this change, with the review's answer to Q1 and any change it asked for (ADR 0018); verify with `openspec validate h2-my-competitions-and-check-in`

## 2. Registration

- [ ] 2.1 `GET /api/participant/entries` with the next action (design D-1, D-3)
- [ ] 2.2 Participant check-in and undo through the field's actor check (D-2); domain tests
- [ ] 2.3 API tests against PostgreSQL for every `my-competitions` and modified `entrant-check-in` scenario, including another person's entry answered as not found
- [ ] 2.4 Regenerate Wolverine code (`codegen write`) and the OpenAPI documents and clients (`pnpm api:generate`); CI drift checks pass

## 3. Public application

- [ ] 3.1 `/me/competitions` (client-rendered) with its states (D-4); header link and account menu entry
- [ ] 3.2 Check-in in the tournament page's next-action area
- [ ] 3.3 Vitest for each Visual input state and `axe-core`; lint and boundary checks pass

## 4. End-to-end journey and seeds

- [ ] 4.1 `tools/Herald.Seed`: a participant with admitted, waiting and ended entries
- [ ] 4.2 Journey 34; the suite passes
- [ ] 4.3 Test script in `e2e/scripts/` (seeded data, `scriptPersona`) with a screenshot per step: list, check in, checked in, undo, locked, empty

## 5. Validation and completion

- [ ] 5.1 `covers` markers for every scenario this change adds; `node scripts/spec-coverage.mjs` passes
- [ ] 5.2 Full run (`scripts/check all` and the e2e suite); record in design.md
- [ ] 5.3 Capture the Visual input states at 1440 and 390 px, compare with the prototypes and record the differences in design.md
- [ ] 5.4 Docs: visual direction §8 and §9.4, herald-reviewer review of the diff; sync the specs and archive the change in the slice's pull request
