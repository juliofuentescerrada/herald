## ADDED Requirements

### Requirement: A participant checks in their own admitted entry
A participant SHALL confirm or undo the check-in of their own admitted entry at any time before the competition starts, under the same rules as the owner's: the check-in revision, repeats returning the current state, the lock while a schedule is published and no check-in for a waiting entry. The check-in history SHALL record the participant as the actor. A participant acting on another person's entry SHALL get not found. There SHALL be no configurable check-in window.

#### Scenario: A participant checks in
- **WHEN** an admitted participant pending check-in checks in before start
- **THEN** their check-in is confirmed with a new check-in revision, and the owner's entries page counts it and shows the participant as its actor

#### Scenario: A participant undoes their check-in
- **WHEN** a participant undoes their confirmed check-in before start
- **THEN** it returns to pending with a new check-in revision

#### Scenario: A stale check-in
- **WHEN** a participant checks in stating an older check-in revision after the owner undid it
- **THEN** the write is rejected as a conflict and the page shows the current state

#### Scenario: Locked by a published schedule
- **WHEN** a participant checks in while the tournament's schedule is published
- **THEN** the check-in is rejected stating that the schedule is published
