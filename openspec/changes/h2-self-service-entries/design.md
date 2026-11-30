## Context

See proposal.md (Why). Registration's `Field` aggregate holds a tournament's entries and decides every admission under one concurrency token (EN-9). An `Entry` references a guest (`GuestId`, `GuestKind`). The terms (registration state, capacity, kind, admission, check-in, locks) come from Tournaments' `TournamentEntryTermsChanged` (ADR 0016). `h2-participant-accounts` adds the participant API group and the person's alias.

## Goals / Non-Goals

**Goals:**

- A participant applies, waits, is admitted, cancels or is rejected under H1's rules, with the race decided once.

**Non-Goals:**

- Team applications, deadlines, notices, My competitions.

## Decisions

### D-1 The entrant (Q1)

`Entry` gains `ParticipantId` (person id, nullable) and `Alias` (nullable, set for participants). Exactly one of `GuestId` and `ParticipantId` is set (a check constraint). `GuestKind` stays `Player` for participant entries, so pairing, standings and events, which read the alias and the entry identifier, need no change. The field's "one active entry per entrant" rule covers both kinds.

### D-2 Apply

`Field.Apply(entryId, participantId, alias, actor, at)`:

1. Terms: registration open, kind individual, visibility public or unlisted, field not locked, competition not started; otherwise rejected naming the condition.
2. An active entry of this participant → `Repeated`, returning it (D-33). A repeat of the same `entryId` with the same participant → `Repeated`.
3. Otherwise the H1 path: admitted while a slot is free under automatic admission, else waiting with its reason; sequence from the field.

The endpoint returns the entry's state, waiting reason, revision and check-in fields, with 201 when created and 200 when repeated.

### D-3 Cancel and reject

`Field.CancelOwn(entryId, participantId, expectedRevision)` reuses the private `Cancel` with cause `Participant` and the participant as actor. It is refused for another person's entry, as not found. `Field.Reject(entryId, expectedRevision, reason, actor)` applies only to a waiting participant entry. It requires a reason (trimmed, at most 500 characters, private), ends the entry with cause `Rejected` and promotes nothing, since a waiting entry held no slot. Both raise `EntryCancelled` (domain) with the cause.

### D-4 Participant reads without an organisation (Q2)

The participant endpoints resolve the person from the token, then load the field by tournament with `IgnoreQueryFilters()`, within a `ParticipantAccess` helper that is the only place allowed to call it (architecture test). Every participant endpoint answers 404 for a tournament that is not published, not public or unlisted, or is unknown, as `public-tournament-page` does, so private tournaments reveal nothing.

### D-5 Terms carry the tournament's summary (Q3)

Tournaments adds `Visibility`, `Title`, `PlannedStartAt`, `TimeZone` and `Venue` to `TournamentEntryTermsChanged` (optional members, contract version 1) and publishes the terms when any of them changes. Registration stores them on `EntryTerms`. Terms sent before this change lack them, and Registration then treats visibility as unknown and refuses to apply until new terms arrive. Every existing published tournament republishes its terms in this slice's migration step (a host command run once per slot, recorded in the task).

### D-6 Next action on the tournament page

The page stays server-rendered and anonymous (`h2-participant-accounts` D-4). After hydration, a signed-in participant's browser calls `GET /api/participant/tournaments/{id}/entry` (404 when none) and renders the area. States and copy:

| State | Shown | Action |
|---|---|---|
| Signed out, open, individual | "Entries are open. Sign in to apply." | Sign in (primary), returns here |
| Signed in, open, no active entry | Admission mode and availability | Apply (primary) |
| Applying | "Applying…" with the button busy | — |
| Admitted | "You're entered" (success label), admitted time | Cancel entry (secondary, confirmation) |
| Waiting, capacity full | "On the waiting list · no place yet", position not shown | Cancel application |
| Waiting, awaiting approval | "Waiting for the organiser's approval · no place yet" | Cancel application |
| Rejected (last entry) | "Not admitted by the organiser" | Apply again while open |
| Cancelled by self (last entry) | "You cancelled your entry" | Apply again while open |
| Field locked | Current state, "The schedule is published. To cancel, contact the organiser." | — |
| Closed / not open / cancelled tournament | The state in words | — |
| Team tournament | "Teams are entered by the organiser." | — |

A failed or lost apply shows "We could not confirm your application" with "Check again", which rereads the entry. A cancellation asks first (modal confirmation, visual direction §5): "Cancel your entry in Saturday Open? You lose your place. Applying again puts you at the end of the queue."

### D-7 Admin entries page

Participant entries appear in the same groups as guests, with an "Account" label after the alias (neutral, icon `user`). A waiting participant entry offers "Reject" beside "Admit". The reject dialog asks for a private reason and says that the participant will see "Not admitted by the organiser" without the reason and may apply again. Rejected entries appear among cancelled ones with the cause "Rejected".

## Visual input

Prototypes: `prototypes/frontend/participant-entry-states.html`.

| Screen | States (`?state=`) |
|---|---|
| Tournament page | `detail-anonymous`, `detail-apply`, `detail-applying`, `detail-admitted`, `detail-waiting-capacity`, `detail-waiting-approval`, `detail-last-slot-taken`, `detail-rejected`, `detail-cancel-confirm`, `detail-locked`, `detail-closed`, `detail-team`, `detail-apply-failed` |
| Admin entries page | `admin-participant-entry`, `admin-reject` |

Visual choices (G-/RU-): one next-action panel near the top, after the title and before the overview (XP-03); states in words with an icon, never colour alone; "Apply" is the only primary action; the waiting copy says plainly that no place is secured.

## Assumptions for review

- **A-1** A participant cannot see their waiting position. H1 shows the owner the queue, but EN-02 promises no position, and showing it would suggest a guarantee.
- **A-2** An organiser cancelling a participant's admitted entry uses the existing Cancel, with cause "owner"; the participant sees "Cancelled by the organiser".

## Risks / Trade-offs

- [Terms without visibility after deployment] → applying is refused until the terms are republished; the one-off command in task 2.2 republishes them for every published tournament.
- [Bypassing the organisation filter] → confined to one helper with an architecture test, and every participant query filters on the signed-in person.
- [Duplicate humans through two identities] → not detected (H2-ID-02); `h2-guest-linkage` handles identified coincidences later.
