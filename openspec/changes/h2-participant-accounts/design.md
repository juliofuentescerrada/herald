## Context

See proposal.md (Why). ADR 0014 signs organisers in through the External ID directory shared with Arcana. In that directory, `herald-api` and `herald-admin` require assignment, and the admin application uses Arcana's `signin` user flow with sign-up off. The host validates bearer tokens for `herald-api` and requires the `Organiser` role on the admin group; the public group is anonymous. Persons are created in Organisations on first need, keyed on `tid` and `oid`.

## Goals / Non-Goals

**Goals:**

- Anyone can create a participant account and act as themself, with no route into administration.

**Non-Goals:**

- Account deletion, retention, profile data beyond an alias, any change to how organisers are admitted.

## Decisions

### D-1 Registrations and user flow (Q1)

- `herald-portal`: a single-page application registration for the public application, with redirect URIs `<origin>/auth` for local, `preview` and `main`, and the `access_as_user` permission on `herald-api`, with admin consent. Assignment is **not** required.
- A user flow of Herald's own, `herald-signup`: sign-up and sign-in **only with Discord**, added to the directory as a custom OpenID Connect identity provider (authorisation code with PKCE, Discord's discovery document, a Discord application owned by the maintainer with its secret held by the directory, never by Herald). Local accounts and e-mail one-time passcode are not enabled in this flow. It collects no attributes beyond what the provider requires. Only `herald-portal` is attached to it. Arcana's `signin` flow keeps sign-up off. Another provider later is one more identity provider on the same flow, with no change to Herald's code.
- `herald-api` → Assignment required: **No**. An unassigned person can then obtain a token for the API, but without the `Organiser` role. `herald-admin` keeps assignment, so the provider still refuses unassigned people at the admin application.

The admin boundary moves from "the provider will not issue a token" to "the token has no role and the host answers 403". The host already enforces the role on every admin endpoint (`sign-in`: 401/403 before any handler); an architecture test keeps every admin endpoint under that policy.

### D-2 The participant group

`HeraldApi` gains `MapParticipantGroup` at `/api/participant`, with a policy that requires an authenticated `herald-api` token and no role. A participant endpoint has no organisation context. It acts on the signed-in person and on resources that person owns, and the next slices check each request against that person. The participant group appears in the OpenAPI documents beside the public one, and the public application's client is generated from both.

### D-3 Alias

Organisations' `Person` gains `ParticipantAlias` (nullable; required to act as a participant). `GET /api/participant/account` returns `{ alias | null }` and creates the person if needed. `PUT /api/participant/account` with `{ alias, expectedRevision }` validates it (trimmed, 1 to 80 characters), records the time and increases the person's revision. The provider's display name is never used as the alias, and an alias is never used for identity or lookup.

### D-4 Public application sign-in

MSAL runs only in the browser, through a `ParticipantSession` service provided in `app.config.ts` and not in `app.config.server.ts`, so server rendering never sees a token. "Sign in" redirects with the current address as state and returns there. A person with no alias is sent to `/account?return=<address>` first. Routes that need a session (`/account` now) use `RenderMode.Client` in `app.routes.server.ts`. The header renders the signed-out form on the server, and the client swaps in the account menu after hydration.

### D-5 Screens

Public header (visual direction §8): brand, then "Tournaments" (the directory, `h2-tournament-directory`), and on the right "Organiser workspace" (text link) and "Sign in" (secondary button). When signed in, the account menu (alias with a chevron) holds Account and Sign out. Account page: one column, heading "Your account", one panel with the alias field, help text ("Shown on your entries and public results. Entries keep the alias they were made with.") and "Save alias". On first sign-in the heading is "Choose your alias" and saving continues to the return address.

## Visual input

Prototypes: `prototypes/frontend/participant-entry-states.html`.

| Screen | States (`?state=`) |
|---|---|
| Public header | `header-signed-out`, `header-signed-in` |
| Account page | `account-first-alias`, `account-alias`, `account-alias-invalid`, `account-save-failed` |
| Admin application | `admin-participant-denied` (the existing access state, reached by a participant) |

Visual choices (G-/RU-): participant copy speaks to the person ("your entries"); one primary action per page; the alias field keeps the 75-character measure; the account menu reuses the admin account menu's component.

## Assumptions for review

- **A-1** Discord is the only sign-up and sign-in method for participants (review answer of 30 November 2026). The alias is chosen in Herald, never taken from the Discord profile.
- **A-2** An alias is required before any participant action, but reading pages never requires it.

## Risks / Trade-offs

- [`herald-api` issues tokens to anyone in the directory] → the role check on every admin endpoint becomes the only barrier, and an architecture test fails if an admin endpoint escapes the policy. Participant endpoints check the person on every request.
- [Self-service accounts in a directory shared with Arcana] → only Arcana's assignment settings keep them out of Arcana. Task 2.1 asks Steward's operator to confirm those settings before the user flow is created.
- [Discord as an OpenID Connect provider is unverified] → External ID federates only OpenID Connect providers. Discord publishes a discovery document, but its acceptance of the `openid` scope and the ID token claims External ID needs are not confirmed. Task 2.1 verifies them first. If Discord cannot be federated that way, the slice stops and asks the maintainer rather than falling back to another method.
- [Two persons for an organiser who plays] → the administrator account and the Discord account are separate directory identities. Accepted for H2; any later linking is a decision of its own.
- [Hydration swap of the header] → a brief signed-out header on reload for a signed-in person; the header reserves the button's width so the layout does not move.
