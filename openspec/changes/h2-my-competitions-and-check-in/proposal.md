## Status

**Proposed in H2 batch 1's proposals pull request, 30 November 2026.** The rules come from [H2-EN-03](../../../docs/herald-h2-functional-discovery.md#h2-en-03-my-competitions-and-next-action), [H2-EN-04](../../../docs/herald-h2-functional-discovery.md#h2-en-04-check-in) and D-33, confirmed on 30 November 2026. It depends on `h2-self-service-entries`. Merging the proposals pull request approves this change (ADR 0018); task 1.1 records that approval.

**Review answers, 30 November 2026 (#111):** the maintainer accepted Q1 and the prototypes as they are.

## Why

A participant with entries in several tournaments needs one place that tells them where they stand and what to do next (XP-04). Check-in is still an owner-only action (`entrant-check-in`), while H2-EN-04 lets an admitted participant confirm or undo it before start. H2-AT-05 is its acceptance.

## What Changes

- **My competitions (H2-EN-03):** a signed-in page, `/me/competitions`, listing the participant's own entries across organisations. Active ones come first, ordered by planned start, then ended ones. Each row shows the tournament's title linking to its page, the organiser, planned start with its time zone, venue or online, the entry's state (admitted, waiting for capacity, waiting for approval, not admitted, cancelled with who cancelled it), check-in when admitted, the competition state, and one next action.
- **Next action:** check in (admitted, pending, before start, field not locked); undo check-in (confirmed, before start, field not locked); "Schedule published · see the tournament" while a schedule is published; none once the competition is running, finalised or cancelled. Published matches for the participant come with H2's later slices; this one does not reveal draft pairings.
- **Participant check-in (D-33, H2-EN-04):** an admitted participant confirms or undoes their own check-in at any time before competition start, under the same rules and revision as the owner's (`entrant-check-in`): no configurable window, waiting entries cannot check in, and the field is locked while a schedule is published. The history records the participant as actor. The tournament page's next-action area offers the same check-in.
- **Header:** "My competitions" appears in the signed-in account menu and as a header link at 700 px and above.
- **Notifiable facts (ADR 0017):** none new; check-in changes by participants are recorded with the existing check-in history.
- One end-to-end journey (34): an admitted participant checks in from My competitions, undoes it and checks in again, sees the organiser's entries page count the check-in, and a waiting participant's entry offers no check-in.

Out of scope: team entries in the list (batch 3), published matches and reports (batch 4), notices (`h2-inbox`), history after the competition (batch 5).

## Decision rows

| Row | Status | Used for |
|---|---|---|
| D-33 Participant admission/check-in | Confirmed 30 Nov 2026 | Pre-start check-in and undo, no window |
| D-29 Absences at start | Confirmed for H1 | Mandatory check-in still gates start; the absence review stays the owner's |

## Open questions for the review

- **Q1** Ended entries (cancelled, rejected, or in finalised or cancelled tournaments) stay in My competitions below the active ones, without a separate history page in this batch. *Recommendation: accept;* private history arrives in batch 5.

## Screens

Prototypes in `prototypes/frontend/participant-entry-states.html` (design.md, Visual input):

- **My competitions (new):** empty; list with each entry state; check-in pending; checked in; undo; check-in locked; check-in failed; loading; narrow layout.
- **Tournament page (modified):** check-in in the next-action area.

## Capabilities

### New Capabilities

- `my-competitions`: the participant's list of own entries and its next actions.

### Modified Capabilities

- `entrant-check-in`: participants check in their own admitted entries.
- `end-to-end-journeys`: journey 34.

## Impact

- `Herald.Registration`: `GET /api/participant/entries`; `POST /api/participant/entries/{id}/check-in` and `/undo-check-in`, stating the check-in revision; no migration (the terms' summary comes from `h2-self-service-entries`).
- Public client; Wolverine's generated code; public application `/me/competitions` (client-rendered) and the check-in in the tournament page's area.
- `e2e/`: journey 34 and its test script; `tools/Herald.Seed`: a participant with admitted, waiting and ended entries.
- Docs: visual direction §8 and §9.4.
