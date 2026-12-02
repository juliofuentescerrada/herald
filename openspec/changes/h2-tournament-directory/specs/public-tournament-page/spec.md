## MODIFIED Requirements

### Requirement: A published public or unlisted tournament has a public page
From publication, a public or unlisted tournament SHALL be readable without signing in at its link: organisation, game or variant, venue, dates with the time zone, participation structure and lifecycle facts as separate labels; from the schedule's publication its published rounds and matches with opponents, rests and resolution causes; from start its standings with provisional or final status, results revision and time, each entrant's explanation, shared positions and departure flags; and the public change log entries. The overview SHALL include the entry conditions: entry unit, capacity, admission (automatic or by the organiser), check-in policy, the announced registration opening and closure with the time zone and, for a team tournament, the roster bounds and active players per match.

#### Scenario: Before start
- **WHEN** a visitor opens the link of a published public tournament with registration open
- **THEN** the page shows its details and "Registration open", "Preparing", and no rounds or standings

#### Scenario: Running
- **WHEN** a visitor opens a running unlisted league with three of six matches resolved
- **THEN** the page shows its rounds with causes and provisional standings with the results revision and time

#### Scenario: Cancelled
- **WHEN** a visitor opens a tournament cancelled after start
- **THEN** the page says it was cancelled and when, shows the voided matches and declares no champion

#### Scenario: A team tournament's entry conditions
- **WHEN** a visitor reads a published public team tournament
- **THEN** its overview shows the entry unit, capacity, admission, check-in policy, announced registration dates with the time zone, roster bounds and active players per match
