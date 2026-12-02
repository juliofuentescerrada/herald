## Context

See proposal.md (Why). After `h2-self-service-entries`, Registration holds participant entries with their alias, and each field's terms carry the tournament's title, planned start, time zone, venue and visibility. Check-in is the entry's own revisioned state (`entrant-check-in`), confirmed or undone by the owner, locked while a schedule is published and closed at start.

## Goals / Non-Goals

**Goals:**

- One page that answers "what do I need to do next?" for each of the participant's entries, and self-service check-in.

**Non-Goals:**

- Matches, results, history, team entries.

## Decisions

### D-1 One query in Registration

`GET /api/participant/entries` reads, through `ParticipantAccess` (`h2-self-service-entries` D-4), every entry of the signed-in participant with its field's terms. It returns, for each entry: the tournament's identifier, title, planned start, time zone, venue, the organiser's name (through `IOrganisationAccess`), the competition state from the terms (not started, started; cancelled from the cancellation cause), the entry's state, cause, waiting reason, revision, check-in state and revision, and `nextAction` computed by the domain. The participant's entries are few, so there is no paging; the query is bounded at 200 and says if it was cut.

### D-2 Check-in for a participant

`Field.CheckIn` and `UndoCheckIn` gain an actor check. The owner keeps acting on any entry; a participant acts only on an entry whose `ParticipantId` is theirs and answers not found otherwise. Revisions, repeats, locks and the start barrier are the existing ones. Nothing changes for the owner's pages, which show the participant as the actor in the check-in history.

### D-3 Next action

Computed in Registration, so the list and the tournament page agree: `checkIn`, `undoCheckIn`, `scheduleLocked`, `none`. A started, finalised or cancelled competition gives `none`.

### D-4 Screens

My competitions (XP-04): the public shell; heading "My competitions"; a list (no table) of entries. Each row has the title as its link, labels for the entry state and check-in beside it, then the organiser, date with time zone and venue, and the next action on the right at 700 px and above, below the text on narrow screens. "Check in" is a secondary button. Confirming it shows a success toast ("Checked in for Saturday Open") and the label changes to "Checked in". "Undo check-in" is a text button that acts directly and offers no confirmation, since it is reversible. "Ended" entries form a second group headed "Earlier entries". Empty: "You have no entries yet" with a link to the directory. A row's failure shows inline in that row with "Try again"; a stale revision rereads the entry and says that it changed elsewhere.

## Visual input

Prototypes: `prototypes/frontend/participant-entry-states.html`.

| Screen | States (`?state=`) |
|---|---|
| My competitions | `mine-empty`, `mine-list`, `mine-checked-in`, `mine-undo`, `mine-locked`, `mine-check-in-failed`, `mine-loading` |
| Tournament page | `detail-check-in` |

Visual choices (G-/RU-): status labels in words with icons beside the title; one action per row; the list keeps 75-character rows of text; the toast reports the outcome only and the row keeps the state.

## Assumptions for review

- **A-1** Check-in confirms the participant's entry, not their physical presence; the copy says "Check in" with help text "Tells the organiser you will take part." under mandatory check-in.

## Risks / Trade-offs

- [Terms summary lags a title or date change] → the list shows the values of the last terms received; the tournament page is authoritative, and the row links to it.
