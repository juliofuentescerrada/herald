## Status

**Proposed in H2 batch 1's proposals pull request, 30 November 2026.** The rules come from [H2-EN-02](../../../docs/herald-h2-functional-discovery.md#h2-en-02-applications-capacity-and-departures), [H2-ID-02](../../../docs/herald-h2-functional-discovery.md#h2-id-02-guests-and-later-verified-linkage) and the batch's decision session of 30 November 2026, which confirmed D-33 with a simpler rejection rule and an alias recorded per entry. It depends on `h2-participant-accounts`. Merging the proposals pull request approves this change (ADR 0018); task 1.1 records that approval.

**Review answers, 30 November 2026 (#111):** the maintainer accepted Q1 to Q3 and the prototypes as they are.

## Why

Only an organisation's owner can enter someone in a tournament (`guest-entries`). H2's first outcome is that a participant obtains a place on their own under the same capacity and queue rules (H2-EN-02). H2-AT-02 (no coincidence checks, repeats return the same entry) and H2-AT-04 (the last-slot race and one promotion per vacancy) are its acceptance.

## What Changes

- **Apply (D-33, H2-EN-02):** a signed-in participant with an alias applies to a published public or unlisted **individual** tournament while its registration is open. The entry records the participant, the alias at that moment and the time. H1's admission rules apply unchanged: automatic admission takes a free slot or waits with "capacity full"; manual admission waits with "awaiting approval". The admission decision is made in Registration's `Field`, under its concurrency token, so two applications cannot both take the last slot.
- **Repeats return the existing entry (D-33):** a participant has at most one active entry per tournament. Applying again while active returns that entry, whatever the request's identifier. This differs from guests, where the owner is told of the existing entry.
- **No coincidence checks (D-31, H2-ID-02):** applying never searches for, flags or blocks a guest with the same name.
- **Cancel own entry (H2-EN-02):** before competition start, the participant cancels their waiting or admitted entry with its revision. A freed slot follows the policy, as an owner's cancellation does. Reapplying later starts a new entry at the back of the queue. While a schedule is published the field is locked: the participant is told to ask the organiser, who withdraws the schedule first.
- **Rejection (decision session, 30 November 2026):** the owner rejects a waiting participant entry with a private reason. The entry ends with the cause "rejected". The participant sees "Not admitted by the organiser" without the reason and may apply again as a new entry. Guests keep "Cancel" only.
- **Team tournaments (decision session):** readable, with no self-service action. The page says that teams enter through the organiser until team representation arrives (batch 3).
- **Tournament page next action (XP-03):** one area driven by the visitor's state: signed out → "Sign in to apply"; signed in, open, no active entry → "Apply"; applying → in progress, with no optimistic "You're in"; admitted → "You're entered" with "Cancel entry"; waiting → the reason in words, no place secured, with "Cancel application"; rejected → "Not admitted by the organiser" with "Apply again" while open; closed, not open or cancelled → the state, with no action. A lost response is reconciled by reading the participant's entry again.
- **Admin entries page (modified):** participant entries appear with the guests, their alias followed by an "Account" label. The owner admits and cancels them as guests, and rejects waiting ones with a reason. "Add player" stays for guests.
- **Contracts:** `TournamentEntryTermsChanged` gains optional `Visibility`, `Title`, `PlannedStartAt`, `TimeZone` and `Venue` (null means online) members, so Registration can check visibility and later slices can list a participant's competitions without reading Tournaments (contract version 1, backwards compatible). `EntryCancelled`'s cause gains `participant` and `rejected`.
- **Notifiable facts (ADR 0017):** participant application (Registration, recorded); entry rejected with its private reason (recorded; published as `EntryCancelled` with cause `rejected` and no reason text); entry cancelled by its participant (recorded). Their consumer is `h2-inbox`.
- One end-to-end journey (33): two participants race for the last slot of an individual tournament, one admitted and one waiting with "capacity full"; repeating the application returns the same entry; the admitted participant cancels and the waiting one is admitted.

Out of scope: My competitions and check-in (`h2-my-competitions-and-check-in`), notices (`h2-inbox`), operative deadlines and post-deadline rules (batch 2), team applications (batch 3), withdrawal after start (an operator action under H1).

## Decision rows

| Row | Status | Used for |
|---|---|---|
| D-33 Participant admission/check-in | Confirmed 30 Nov 2026 (rejected participants may apply again) | Apply, repeat, cancel, reject |
| D-31 Guest coincidence/linkage | Partial; no coincidence check confirmed 13 Nov 2026 | No search at application |
| D-30 Participant/admin boundary | Confirmed direction; alias per entry 30 Nov 2026 | Alias recorded on the entry |
| D-22 Guest identity scope | Confirmed | Guests unchanged beside participant entries |

## Open questions for the review

- **Q1** An entry's entrant becomes either a guest (player or team) or a participant, and a participant entry stores its alias. Guest entries keep reading the guest's name. *Recommendation: accept.* The alternative is a hidden guest created for each participant, which would mix identities that H2-ID-02 keeps apart.
- **Q2** Participant endpoints have no organisation context. Registration reads the participant's own entries across organisations through one query that filters on the participant and bypasses the organisation filter, and an architecture test keeps that bypass to the participant feature folder. *Recommendation: accept.*
- **Q3** The tournament's title, planned start, time zone and venue travel in the entry terms (Contracts above) rather than being read from Tournaments at request time. *Recommendation: accept;* `h2-my-competitions-and-check-in` and `h2-inbox` use them.

## Screens

Prototypes in `prototypes/frontend/participant-entry-states.html` (design.md, Visual input):

- **Tournament page (modified):** next action signed out; apply; applying; admitted; waiting for capacity; waiting for approval; last slot taken (waiting after applying); rejected; cancel confirmation; field locked; registration closed; team tournament; apply failed.
- **Admin entries page (modified):** participant entry with its Account label; reject dialog.

## Capabilities

### New Capabilities

- `participant-entries`: a participant's application, repeat, cancellation and rejection.

### Modified Capabilities

- `guest-entries`: entries may be a participant's; rejection; the admin page shows participant entries.
- `public-tournament-page`: the next-action area.
- `end-to-end-journeys`: journey 33.

## Impact

- `Herald.Registration`: `Entry` entrant (guest or participant) and alias, `Field.Apply`, `CancelOwn`, `Reject`, cancellation causes; participant endpoints `POST /api/participant/tournaments/{id}/entries`, `GET /api/participant/tournaments/{id}/entry`, `POST /api/participant/entries/{id}/cancel`; admin `POST .../entries/{id}/reject`; migration.
- `Herald.Contracts`: `TournamentEntryTermsChanged` optional members; `EntryCancelled` causes. `Herald.Tournaments` publishes the new members; Competition and Tournaments' consumers accept participant entries (alias from the contract, as today).
- Public and admin clients; Wolverine's generated code; public tournament page; admin entries feature.
- `e2e/`: journey 33 and its test script; `tools/Herald.Seed`: open individual tournaments, one with one free slot, one with manual admission.
- Docs: ADR 0017's inventory, visual direction §8 and §9.4.
