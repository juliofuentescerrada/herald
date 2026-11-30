## ADDED Requirements

### Requirement: A participant lists their own entries
A signed-in participant SHALL see their own entries across organisations: active entries first by planned start, then ended entries. Each SHALL show the tournament's title linking to its page, organiser, planned start with its time zone, venue or online, the entry's state (admitted, waiting for capacity, waiting for approval, not admitted by the organiser, or cancelled with who cancelled it), its check-in state when admitted, and one next action. The list SHALL include no other person's entries and no draft pairings.

#### Scenario: A participant with several entries
- **WHEN** a participant admitted in one tournament and waiting in another opens My competitions
- **THEN** both entries are listed with their states, the waiting one saying that no place is secured

#### Scenario: No entries
- **WHEN** a participant with no entries opens My competitions
- **THEN** the page says they have no entries yet and links to the directory

### Requirement: The next action follows the entry's current state
The next action SHALL be check in for an admitted entry pending check-in, undo check-in for a confirmed one, while the competition has not started and no schedule is published; it SHALL say that the schedule is published while the field is locked, and SHALL offer nothing once the competition has started, finished or been cancelled, or for a waiting or ended entry. The list and the tournament page SHALL offer the same action for the same entry.

#### Scenario: A waiting entry
- **WHEN** a participant's entry waits for capacity
- **THEN** it offers no check-in
