## Status

**Proposed in H2 batch 1's proposals pull request, 30 November 2026.** The rules come from [H2-EN-01](../../../docs/herald-h2-functional-discovery.md#h2-en-01-directory-and-tournament-detail) and [H2-ID-03](../../../docs/herald-h2-functional-discovery.md#h2-id-03-visibility-and-invitation-lifecycle). The batch's decision session of 30 November 2026 chose every EN-01 filter and team tournaments readable without self-service until batch 3 (roadmap, H2 batch 1). It depends on no other slice. Merging the proposals pull request approves this change (ADR 0018); task 1.1 records that approval.

**Review answers, 30 November 2026 (#111):** the maintainer accepted Q1 and Q2 and the prototypes as they are.

## Why

A tournament can only be followed by someone who already has its link (`public-tournament-page`). H2's first outcome starts with discovery: a person finds a suitable event and reads its conditions before any account (XP-02, XP-03). H2-AT-03 tests that only public tournaments are listed.

## What Changes

- **Directory (H2-EN-01):** the public application's `/tournaments` page lists published **public** tournaments. Unlisted and private tournaments never appear, not even for a search on their exact title (H2-ID-03). Each card shows the title, game or variant, organiser, entry unit (individual or team), planned start with its reference time zone, venue or "Online", the registration state, the competition state when it is running, finalised or cancelled, and indicative availability ("5 of 16 places taken"; "Full · waiting list" while registration is open). The card's title links to the tournament page.
- **Filters (decision session, 30 November 2026):** game or variant (text), dates (planned start from and to), on-site or online, location (venue text), registration state (not open, open, closed) and entry (individual, team). Active filters stay visible with a reset. The dates filter starts from today, so past events are found by clearing it; public results stay discoverable (EN-01). Results are ordered by planned start, 20 per page, with "Show more".
- **Availability is indicative:** the count comes from Tournaments' field counts and may lag a moment. The cards never promise a place, and only admission secures one (EN-01).
- **Tournament page (modified):** the Overview gains an "Entry" group: entry unit, capacity, admission (automatic or by the organiser), check-in policy, registration opening and closure as announced with the time zone and, for team tournaments, roster bounds and active players per match. The minimum field and operative deadlines come in batch 2. The next action belongs to `h2-self-service-entries`.
- **Header:** "Tournaments" links to the directory (`h2-participant-accounts` places it).
- **Notifiable facts (ADR 0017):** none.
- One end-to-end journey (32): a visitor filters the directory, resets it, opens a listed tournament, and an unlisted tournament stays out of the results while its link still opens.

Out of scope: private tournaments and invitations (`h2-private-invitations`, batch 2), the minimum field and deadline automation (batch 2), event imagery, recommendations, people search.

## Decision rows

| Row | Status | Used for |
|---|---|---|
| D-32 Discovery/private invitations | Public and unlisted part settled with batch 1 (30 Nov 2026, filters); private access and invitations proposed for batch 2 | Listing rules and filters |
| D-27 Lifecycle/visibility/deadlines | Confirmed for H1 15 Nov 2026 | Public and unlisted from publication |
| D-09 Public identity/history | Partial | Organiser name and aliases only, no contacts |

## Open questions for the review

- **Q1** The directory lists finalised and cancelled public tournaments too ("public historical results remain discoverable"), hidden only by the default "from today" dates filter. *Recommendation: accept.* The alternative is a separate "past events" view.
- **Q2** Tournaments serves the directory from its own records and its field-count projection, with the organiser's name through `IOrganisationAccess` as the public page does. Filters on free-text game and venue use a case- and accent-insensitive contains match. *Recommendation: accept.*

## Screens

Prototypes in `prototypes/frontend/participant-entry-states.html` (design.md, Visual input):

- **Directory (new):** results, filtered, no matches, loading, failed with retry, narrow layout with the filter summary.
- **Tournament page (modified):** the Entry group for an individual and a team tournament.

## Capabilities

### New Capabilities

- `tournament-directory`: the public listing, its filters and what it never lists.

### Modified Capabilities

- `public-tournament-page`: the Entry group.
- `end-to-end-journeys`: journey 32.

## Impact

- `Herald.Tournaments`: anonymous `GET /api/public/tournaments` with filters and paging; an index for public published tournaments by planned start; the Entry group in `GetPublicTournament`.
- Public OpenAPI document and client; public application `/tournaments` route (server-rendered, `no-store` like the tournament page).
- `e2e/`: journey 32 and its test script; `tools/Herald.Seed`: several public tournaments across games, units, places and states, and an unlisted one.
- Docs: visual direction §8 and §9.4.
