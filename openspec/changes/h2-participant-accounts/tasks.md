## 1. Review gates

- [x] 1.1 Record in proposal.md that merging H2 batch 1's proposals pull request approved this change, with the review's answers to Q1 and Q2 and any change it asked for (ADR 0018); verify with `openspec validate h2-participant-accounts`

## 2. Directory and host

- [ ] 2.1 Verify that Discord can be federated as a custom OpenID Connect provider (discovery document, `openid` scope, ID token claims), and stop to ask the maintainer if not; then ask Steward's operator, once they confirm that Arcana's registrations require assignment, for the Discord identity provider, `herald-portal`, the Discord-only `herald-signup` user flow and assignment off on `herald-api`; record the steps in `docs/operations/identity.md` (design D-1)
- [ ] 2.2 `HeraldApi` participant group and its policy; architecture test that every admin endpoint requires the Organiser role (D-1, D-2)
- [ ] 2.3 Organisations: participant alias on `Person`, `GET`/`PUT /api/participant/account`, migration; API tests for every `participant-accounts` scenario, including 403 for a participant on admin endpoints (D-3)
- [ ] 2.4 Regenerate Wolverine code (`codegen write`) and the OpenAPI documents and clients (`pnpm api:generate`); CI drift checks pass

## 3. Public application

- [ ] 3.1 Browser-only participant session, sign-in with return, the header and account menu (D-4, D-5)
- [ ] 3.2 `/account` page with first-alias and change states
- [ ] 3.3 Vitest for each Visual input state and `axe-core`; SSR isolation check that server rendering holds no token; lint and boundary checks pass

## 4. End-to-end journey and seeds

- [ ] 4.1 Fake provider: the public application's client and a participant persona without the Organiser role; journey 1 follows "Organiser workspace"
- [ ] 4.2 `tools/Herald.Seed`: participant personas with aliases
- [ ] 4.3 Journey 31; the suite passes
- [ ] 4.4 Test script in `e2e/scripts/` (seeded data, `scriptPersona`) with a screenshot per step: signed-out header, first alias, signed-in header, organisation creation refused, admin application refused

## 5. Validation and completion

- [ ] 5.1 `covers` markers for every scenario this change adds; `node scripts/spec-coverage.mjs` passes
- [ ] 5.2 Full run (`scripts/check all` and the e2e suite); record in design.md
- [ ] 5.3 Capture the Visual input states at 1440 and 390 px, compare with the prototypes and record the differences in design.md
- [ ] 5.4 Docs: visual direction §8 and §9.4, ADR 0014 follow-up on participant accounts, herald-reviewer review of the diff; sync the specs and archive the change in the slice's pull request
