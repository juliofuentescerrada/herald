## Context

See proposal.md (Why). Tournaments owns the configuration (title, game/variant as free text, entry kind, capacity, planned start, reference time zone, location on-site with a venue or online, admission, check-in, visibility) and a projection of the field counts from Registration. The public tournament page is server-rendered from `GET /api/public/tournaments/{id}` with `Cache-Control: no-store`.

## Goals / Non-Goals

**Goals:**

- A visitor finds and compares public events without signing in; nothing unlisted or private leaks.

**Non-Goals:**

- Private access, the minimum field, search ranking, imagery.

## Decisions

### D-1 One query in Tournaments

`GET /api/public/tournaments?q-game=&from=&to=&location=on-site|online&venue=&registration=not-open|open|closed&entry=individual|team&after=<cursor>` returns up to 20 cards and a cursor. The query filters `Publication = Published AND Visibility = Public` before any other condition. Unlisted and private rows can never match, whatever the text. The organiser's name comes through `IOrganisationAccess.FindNameAsync` for the page's organisations in one call. `from` defaults to today in the visitor's time zone, sent by the client. The server applies no default, so the API stays explicit.

### D-2 Text filters

`q-game` and `venue` match a case- and accent-insensitive substring through PostgreSQL's `unaccent` and `ILIKE`, with an index on the normalised value. The text is never used for anything but the filter, and it is limited to 80 characters.

### D-3 Ordering and paging

Ordered by planned start (instant), then the tournament's identifier. The cursor carries both values, so a new tournament published while paging is never skipped or shown twice.

### D-4 Availability

`admitted of capacity` comes from the field-count projection Tournaments already keeps for its list (ADR 0016). "Full · waiting list" appears when admitted equals capacity and registration is open. With registration closed, availability is hidden: no new entries are possible.

### D-5 Screens

Directory (XP-02, visual direction §8): the public shell; heading "Tournaments", then the filter form. At 700 px and above the filters sit in one wrapping row above the results. Below 700 px a "Filters (2)" button opens them in a panel. The active filters are listed as removable chips with "Reset filters". The results are a list of cards (a `ul` of articles), one column below 700 px and two columns at 700 px and above. Each card has the title as its link, labels for registration and competition beside it, then game, organiser, unit, date with time zone, venue or online, and availability in tabular figures. States: loading keeps the filters and shows a skeleton list; no matches names the filters and offers reset; failed shows a notice with "Try again", keeping the filters.

Tournament page: the Overview's `dl` gains the Entry rows listed in the proposal; team rows appear only for team tournaments.

## Visual input

Prototypes: `prototypes/frontend/participant-entry-states.html`.

| Screen | States (`?state=`) |
|---|---|
| Directory | `directory-results`, `directory-filtered`, `directory-no-matches`, `directory-loading`, `directory-failed`, `directory-narrow-filters` |
| Tournament page | `detail-anonymous` (individual, Entry group), `detail-team` (team rows) |

Visual choices (G-/RU-): cards are for scanning, so no card carries an accent action (XP-02); states in words with an icon; numbers in tabular figures; the two-column grid is the only multi-column layout, and it stays within §8's 1200 px public cap.

## Assumptions for review

- **A-1** "Game" and "variant" are one free-text field today, so they share one filter.
- **A-2** The directory needs no account and sets no cookie.

## Risks / Trade-offs

- [Counts lag admissions] → the card says "places taken", never "places left guaranteed". The tournament page and the application response are authoritative.
- [Accent-insensitive search needs `unaccent`] → the extension is created by Tournaments' migration. Azure Database for PostgreSQL allows it, and `m4-infra` lists it in the server's allowed extensions (task 2.1 checks).
