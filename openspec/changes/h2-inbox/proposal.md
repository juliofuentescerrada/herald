## Status

**Proposed in H2 batch 1's proposals pull request, 30 November 2026.** The rules come from [H2-NT-01](../../../docs/herald-h2-functional-discovery.md#h2-nt-01-in-app-inbox) and [ADR 0017](../../../docs/adr/0017-notifications-consume-fact-events.md). The batch's decision session of 30 November 2026 placed the inbox in this batch, so that admission, promotion and rejection reach the participant. It depends on `h2-self-service-entries`, which records participant entries and their causes. Merging the proposals pull request approves this change (ADR 0018); task 1.1 records that approval.

**Review answers, 30 November 2026 (#111):** the maintainer accepted Q1 and Q2 and the prototypes as they are.

## Why

A participant who waits for a place is not watching the page when a slot frees: H2-EN-02 says that a promotion "creates a notice". ADR 0017 places notices in a consumer-only `Notifications` module, created with its first consumer, which this is. H2-AT-04's promotion and part of H2-AT-20 (no duplicate notices; delivery never reverses a decision) are its acceptance.

## What Changes

- **Notifications module (ADR 0017):** a new consumer-only module with its own schema. It subscribes to `Herald.Contracts` and nothing calls it but its own participant endpoints. It owns recipients, the in-app inbox and deduplication, and publishes nothing that changes competitive state.
- **Notices in this batch (H2-NT-01):** to the participant whose entry it concerns:
  - admitted by the organiser, or promoted from the waiting list (not when admitted on applying: the participant has just seen it);
  - not admitted by the organiser (rejected);
  - cancelled by the organiser, marked absent at start, or cancelled because the tournament was cancelled.

  A participant's own cancellation creates no notice. Guest entries have no account and get no notice (organisers keep their usual channels, D-26).
- **One notice per fact, recipient and channel (ADR 0017):** keyed on the entry, its revision, the recipient and the channel `in-app`, so redelivery and replay create no duplicate.
- **Inbox:** the header shows "Notices" with the unread count for a signed-in participant. `/me/notices` lists notices newest first, unread ones marked, each naming the tournament and what happened, with its time. Opening a notice marks it read and goes to the tournament page, where the current state is shown again (the notice is not the authority). "Mark all as read" clears the count. Reading a notice confirms nothing.
- **Notices hold codes and identifiers:** wording is composed when read. The tournament's title comes from Notifications' projection of the entry terms. When the tournament stops being public or unlisted, the notice keeps its text and its link answers like any other private tournament: Herald keeps no private content in it.
- **Contracts:** `EntryAdmitted` and `EntryCancelled` gain an optional `ParticipantId` (contract version 1, backwards compatible), set for participant entries.
- **Notifiable facts (ADR 0017):** this change consumes facts and introduces none; the inventory's "Published" column names Notifications as a consumer of `EntryAdmitted` and `EntryCancelled`.
- One end-to-end journey (35): a waiting participant is promoted when the owner cancels an admitted entry, sees one unread notice, opens it and reaches the tournament showing the entry admitted, and the unread count clears.

Out of scope: notices for organisers, published pairings, check-in reminders and the cancellation recipients beyond the participant (batch 2, D-35), team representatives (batch 3), reports (batch 4), e-mail (H5), preferences.

## Decision rows

| Row | Status | Used for |
|---|---|---|
| D-38 Notices/history/API | Proposed detail; inbox placed in batch 1 on 30 Nov 2026 | In-app notices, recipients, no e-mail |
| D-33 Participant admission/check-in | Confirmed 30 Nov 2026 | Which entry changes notify |
| D-35 Minimum-field cancellation | Confirmed | Not in this batch; its recipients extend this inbox in batch 2 |

## Open questions for the review

- **Q1** No notice for an admission on applying, since the response already shows it. *Recommendation: accept.*
- **Q2** Notices are kept for good in H2, like other records (ADR 0007); retention and deletion wait for the account-deletion policy that H2-HI-01 requires. *Recommendation: accept.*

## Screens

Prototypes in `prototypes/frontend/participant-entry-states.html` (design.md, Visual input):

- **Public header (modified):** Notices with an unread count.
- **Notices (new):** empty; unread and read; marked all as read; loading; load failed; a notice whose tournament is no longer available.

## Capabilities

### New Capabilities

- `participant-notices`: in-app notices for a participant's entry changes, deduplication and the inbox.

### Modified Capabilities

- `module-boundaries`: the Notifications module, consumer only.
- `end-to-end-journeys`: journey 35.

## Impact

- New `src/Herald.Notifications` module and `tests/Herald.Notifications.Tests`: schema, migration, consumers of `EntryAdmitted`, `EntryCancelled` and `TournamentEntryTermsChanged`; participant endpoints `GET /api/participant/notices`, `GET .../notices/unread-count`, `POST .../notices/{id}/read`, `POST .../notices/read-all`; architecture tests (references only `Herald.Contracts` and `Herald.ModuleHosting`).
- `Herald.Contracts`: optional `ParticipantId`; `Herald.Registration` sets it.
- Public client; Wolverine's generated code (new queues, ADR 0016); public application header and `/me/notices`.
- `e2e/`: journey 35 and its test script; `tools/Herald.Seed`: a participant with read and unread notices (through the real flow: waiting, then promoted).
- Docs: ADR 0017 (module created, inventory), visual direction §8 and §9.4, `src/CLAUDE.md` module list if it lists modules.
