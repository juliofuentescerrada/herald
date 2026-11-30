## Context

See proposal.md (Why). ADR 0017 decided a consumer-only `Notifications` module that receives fact events through durable local queues (ADR 0016) and deduplicates on subject, subject revision, recipient and channel. Registration publishes `EntryAdmitted` v1 (alias, cause, actor) and `EntryCancelled` v1 (alias, cause, actor) for every entry; `h2-self-service-entries` adds the causes `participant` and `rejected`, and the entry terms carry the tournament's title.

## Goals / Non-Goals

**Goals:**

- A participant learns of a change to their entry they did not make, once, with a link to the current state.

**Non-Goals:**

- Organiser notices, other channels, preferences, real-time push.

## Decisions

### D-1 Module and schema

`Herald.Notifications` follows the module template (`src/CLAUDE.md`): its schema `notifications`, its `ModuleDatabase`, its migrations, registration in the host. Tables: `notices` (id, recipient person id, kind, tournament id, entry id, entry revision, occurred at, read at, unique on entry id + entry revision + recipient + channel) and `tournaments` (id, title, last terms revision), the title projection.

### D-2 Consumers

- `EntryAdmitted` with `ParticipantId` and cause `owner` or `promotion` → notice `admitted` or `promoted`.
- `EntryCancelled` with `ParticipantId` and cause `rejected`, `owner`, `absent-at-start` or `tournament-cancelled` → notice of that kind. Cause `participant` → none.
- `TournamentEntryTermsChanged` → upsert the title when the revision is higher (ADR 0016).

An insert that hits the unique key is a repeat and does nothing. Handlers never call another module.

### D-3 Reads

`GET /api/participant/notices?before=<cursor>` returns 30 notices newest first with kind, tournament id and title, occurred at, and read. The client composes the words: "You have a place in Saturday Open: a place became free", "You have a place in Saturday Open: the organiser admitted you", "The organiser did not admit your entry in Saturday Open", "Your entry in Saturday Open was cancelled by the organiser", "You were marked absent at the start of Saturday Open", "Saturday Open was cancelled". `GET .../unread-count` returns a number; the header asks for it on load and after each notices action, with no polling in H2. `POST .../{id}/read` and `.../read-all` are idempotent. A notice's link is the tournament page, whose own access rules apply.

### D-4 Screens

Header: "Notices" (icon `bell`) with the count as a label ("Notices, 2 unread" for assistive technology), hidden when signed out. Notices page: heading "Notices", "Mark all as read" (text button) at the right of the heading when any is unread, then a list. Each item has an unread marker (a dot plus the words "Unread" for screen readers), the sentence, and the time with the tournament's time zone when known. The whole item is a link. Empty: "No notices yet. We'll tell you here when an organiser changes one of your entries." Load failed: notice with "Try again". A notice whose tournament is no longer available still lists; its page says "This tournament is not available".

## Visual input

Prototypes: `prototypes/frontend/participant-entry-states.html`.

| Screen | States (`?state=`) |
|---|---|
| Public header | `header-signed-in` (with count) |
| Notices | `notices-empty`, `notices-unread`, `notices-all-read`, `notices-loading`, `notices-failed`, `notices-unavailable-target` |

Visual choices (G-/RU-): an inbox item is distinct from a toast (XP-08); unread is shown by weight, a marker and words, never colour alone; one optional bulk action.

## Assumptions for review

- **A-1** No notice is sent for changes the participant made themself (applying, cancelling, checking in).
- **A-2** An organiser who is also a participant gets notices only about their participant entries.

## Risks / Trade-offs

- [Title projection lags or is missing for a tournament whose terms predate it] → the notice says "a tournament" until the terms arrive; `h2-self-service-entries`' republish command fills every published tournament.
- [No polling] → the count updates on navigation, not live; live updates are H5.
