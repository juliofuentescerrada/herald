## Status

**Proposed in H2 batch 1's proposals pull request, 30 November 2026.** The rules come from the batch's decision session of the same day, recorded in the [decision register](../../../docs/herald-functional-discovery.md#15-decision-register-and-development-gates) (D-30) and [H2-ID-01](../../../docs/herald-h2-functional-discovery.md#h2-id-01-open-participant-account-restricted-administration). The session left the identity provider's design to this change (Q1). Merging the proposals pull request approves this change (ADR 0018); task 1.1 records that approval.

**Review answers, 30 November 2026 (#111):** the maintainer accepted Q1 and Q2 and added to Q1 that sign-up and sign-in to `herald-portal` go only through external identity providers, starting with Discord alone (no e-mail one-time passcode). This proposal, its design, tasks and specification were revised accordingly.

**Approved for implementation on 2 December 2026**, when the maintainer merged H2 batch 1's proposals pull request (#111) (ADR 0018). The review accepted Q1, with sign-up and sign-in through external identity providers only, Discord first, and Q2 as recommended; the revision above is the only change it asked for.

## Why

Herald signs in only the organisers the platform operator assigns (D-21). H2 needs anyone to be able to take part on their own: D-30, confirmed on 13 November 2026, opens participant accounts without opening administration. Every later H2 slice acts as a signed-in participant, so this one comes first. H2-AT-01 is its acceptance.

## What Changes

- **Open participant accounts (D-30, H2-ID-01):** anyone creates an account from the public application and signs in with it, **only through an external identity provider: Discord, for now** (review answer to Q1). The account gives no Organiser role, no organisation membership and no way to create an organisation. A person is still keyed on the provider's directory and object identifiers (`sign-in`). An organiser's administrator account (e-mail one-time passcode) and their Discord participant account are therefore two directory identities and two Herald persons; this batch does not link them.
- **Display alias:** on first sign-in the participant chooses an alias, required after trimming and at most 80 characters like a guest's name, not unique. They can change it on their account page. Entries record the alias they were made with (`h2-self-service-entries`, decision session of 30 November 2026), so a change applies to new entries only.
- **Participant API group:** a third endpoint group, `/api/participant/...`, requires a valid token for Herald's API and no role. Admin endpoints keep requiring the Organiser role: a participant's token gets 403 there and reaches no handler.
- **Provider design (Q1, accepted with the Discord addition):** a new application registration for the public application, `herald-portal`, in a sign-up and sign-in user flow of Herald's own in the shared directory, whose only identity provider is Discord, federated as a custom OpenID Connect provider; e-mail one-time passcode and local accounts are not offered there. Arcana's `signin` flow is not touched, and sign-up stays off there. `herald-api` stops requiring assignment, because participants' tokens must reach it; `herald-admin` keeps requiring it, and the Organiser role stays the admin boundary. The registrations are made by hand by Steward's operator, as `docs/operations/identity.md` already records for the others.
- **Public application:** the header's "Sign in" signs a participant in and returns them to the page they were on. The organisers' way in becomes the link "Organiser workspace" (Q2). There is an account menu with the alias, Account and Sign out, and an Account page with the alias form. Pages that need a participant session (Account here; My competitions and Notices in later slices) are rendered in the browser. Server-rendered public pages stay anonymous.
- **Admin application unchanged:** a participant who opens it is refused by the provider, because `herald-admin` requires assignment, and Herald shows the existing "Herald access is by invitation" state.
- **Notifiable facts (ADR 0017):** none.
- One end-to-end journey (31): a visitor creates a participant account, chooses an alias, returns to the tournament they were reading, and is refused organisation creation and the admin application.

Out of scope: profile fields other than the alias; account deletion and data retention (H2-HI-01 says these need their own policy); linking guests to accounts (`h2-guest-linkage`, batch 5); scoped staff roles (batch 4).

## Decision rows

| Row | Status | Used for |
|---|---|---|
| D-30 Participant/admin boundary | Confirmed direction; provider design here (Q1) | Open accounts, restricted administration |
| D-21 H1 onboarding/private access | Confirmed | Administrator access by assignment only, unchanged |
| D-31 Guest coincidence/linkage | Partial; no coincidence check confirmed | No guest search at account creation |

## Open questions for the review

- **Q1 (D-30's provider design)** As described above: a `herald-portal` registration in a Herald-owned sign-up and sign-in user flow; `herald-api` without assignment, with the Organiser role enforced by Herald; `herald-admin` still with assignment. The alternative is a second API registration for participants, which keeps `herald-api` assignment-only but gives the host two audiences to validate and the client two token requests. *Recommendation: the first.* Accounts created by sign-up live in the directory shared with Arcana. Task 2.1 asks Steward's operator to confirm that Arcana's registrations require assignment, so these accounts cannot reach Arcana.
- **Q2** The public header's "Sign in" becomes the participant's sign-in, and organisers reach the admin application through an "Organiser workspace" link. Journey 1 changes with it. *Recommendation: accept.*

## Screens

Prototypes in `prototypes/frontend/participant-entry-states.html` (design.md, Visual input):

- **Public header (modified):** signed out; signed in, with the account menu.
- **Account page (new):** first sign-in alias, alias saved, validation, save failure.
- **Admin application (unchanged):** a participant sees the existing "access is by invitation" state.

## Capabilities

### New Capabilities

- `participant-accounts`: open participant sign-up, the alias, the participant API group and the boundary with administration.

### Modified Capabilities

- `sign-in`: "no self-service registration" now covers the admin application only; the API has three groups.
- `end-to-end-journeys`: journey 1 follows "Organiser workspace"; journey 31; a participant persona.

## Impact

- `Herald.Organisations`: the person's participant alias; `GET`/`PUT /api/participant/account`; migration.
- `Herald.ModuleHosting` (`HeraldAuthentication`, `HeraldApi`): the participant group and its policy.
- Public application: MSAL in the browser only (none in server rendering), the header, `/account`; the participant client generated from the OpenAPI document's participant group.
- `e2e/`: the fake provider issues tokens to the public application's client; a participant persona without the Organiser role; journey 31; journey 1 updated.
- `tools/Herald.Seed`: participant personas with aliases.
- Docs: `docs/operations/identity.md` (`herald-portal`, the user flow, assignment on `herald-api`), visual direction §8 and §9.4, ADR 0014's follow-ups.
