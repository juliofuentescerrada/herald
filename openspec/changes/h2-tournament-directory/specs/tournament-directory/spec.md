## ADDED Requirements

### Requirement: The directory lists published public tournaments only
The public application SHALL offer a directory, readable without signing in, of published tournaments whose visibility is public. Unlisted and private tournaments SHALL never appear in it, whatever the filters, including a search for their exact title. Each listed tournament SHALL show its title linking to its page, game or variant, organiser, entry unit, planned start with its reference time zone, venue or online, registration state, competition state when it is running, finalised or cancelled, and indicative availability while registration is open. The directory SHALL show no contacts, private reasons or entrant identities.

#### Scenario: A visitor opens the directory
- **WHEN** a visitor opens the directory without signing in
- **THEN** they see the published public tournaments planned from today, ordered by planned start, with their facts

#### Scenario: An unlisted tournament is searched by its title
- **WHEN** a visitor filters the game or venue text with the exact title of an unlisted tournament, and of a private one
- **THEN** neither tournament is listed, and the unlisted tournament's link still opens its page

#### Scenario: A full tournament with registration open
- **WHEN** a public tournament's admitted entries equal its capacity and its registration is open
- **THEN** its card says it is full with a waiting list, and promises no place

### Requirement: The directory filters by the tournament's conditions
The directory SHALL filter by game or variant text, planned start from and to, on-site or online, venue text, registration state and entry unit, in any combination. Text filters SHALL match case- and accent-insensitively anywhere in the value. The planned-start filter SHALL start from today and MAY be cleared to list past tournaments. Active filters SHALL stay visible, each removable, with a reset. Results SHALL be paged by planned start so that a tournament published while paging is neither skipped nor repeated.

#### Scenario: Filters combine
- **WHEN** a visitor filters by team entry, online and registration open
- **THEN** only public team tournaments played online with registration open are listed

#### Scenario: No tournament matches
- **WHEN** no public tournament matches the filters
- **THEN** the directory says that no tournament matches them and offers to reset them, distinct from a failure to load

#### Scenario: Past tournaments
- **WHEN** a visitor clears the planned-start filter
- **THEN** finalised and cancelled public tournaments are listed with their competition state

#### Scenario: The directory fails to load
- **WHEN** the directory's request fails
- **THEN** the page keeps the filters and offers to try again
