## 1. Review gates

- [ ] 1.1 Record in proposal.md that merging H2 batch 1's proposals pull request approved this change, with the review's answers to Q1 and Q2 and any change it asked for (ADR 0018); verify with `openspec validate h2-tournament-directory`

## 2. Tournaments

- [ ] 2.1 `GET /api/public/tournaments` with filters, ordering and cursor; `unaccent` and indexes in a migration, checked against the slots' allowed extensions (design D-1 to D-4)
- [ ] 2.2 The Entry group in `GetPublicTournament`
- [ ] 2.3 API tests against PostgreSQL for every `tournament-directory` and modified `public-tournament-page` scenario, including unlisted and private titles searched exactly
- [ ] 2.4 Regenerate Wolverine code (`codegen write`) and the OpenAPI documents and clients (`pnpm api:generate`); CI drift checks pass

## 3. Public application

- [ ] 3.1 `/tournaments` directory page (server-rendered, `no-store`) with filters, chips, reset, paging and its states (D-5)
- [ ] 3.2 Entry group on the tournament page
- [ ] 3.3 Vitest for each Visual input state and `axe-core`; lint and boundary checks pass

## 4. End-to-end journey and seeds

- [ ] 4.1 `tools/Herald.Seed`: public tournaments across games, units, on-site and online, registration and competition states; one unlisted
- [ ] 4.2 Journey 32; the suite passes
- [ ] 4.3 Test script in `e2e/scripts/` (seeded data, `scriptPersona`) with a screenshot per step: directory, filtered, no matches, reset, tournament page with the Entry group, narrow filters

## 5. Validation and completion

- [ ] 5.1 `covers` markers for every scenario this change adds; `node scripts/spec-coverage.mjs` passes
- [ ] 5.2 Full run (`scripts/check all` and the e2e suite); record in design.md
- [ ] 5.3 Capture the Visual input states at 1440 and 390 px, compare with the prototypes and record the differences in design.md
- [ ] 5.4 Docs: visual direction §8 and §9.4, herald-reviewer review of the diff; sync the specs and archive the change in the slice's pull request
