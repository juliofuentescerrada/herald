## ADDED Requirements

### Requirement: A participant applies to an individual tournament while registration is open
A signed-in participant with an alias SHALL be able to apply to a published public or unlisted individual tournament whose registration is open and whose competition has not started. The entry SHALL record the participant, their alias at that moment, and the time. Admission SHALL follow the tournament's policy and capacity exactly as for a guest entry: with automatic admission the entry is admitted while a slot is free and otherwise waits with "capacity full"; with manual admission it waits with "awaiting approval". Applying SHALL be rejected, naming the condition, when registration is not open, the tournament is a team tournament or its schedule is published. A private, draft or unknown tournament SHALL answer as not found. Applying SHALL NOT search for, flag or block a guest with the same name.

#### Scenario: A participant takes a free slot
- **WHEN** a participant applies to an open individual tournament with automatic admission and a free slot
- **THEN** their entry is admitted with their alias and they are told they are entered

#### Scenario: Two participants race for the last slot
- **WHEN** two participants apply at the same time to a tournament with one free slot and automatic admission
- **THEN** exactly one entry is admitted and the other waits with "capacity full"

#### Scenario: Manual admission
- **WHEN** a participant applies to an open tournament with manual admission
- **THEN** their entry waits with "awaiting approval" and holds no slot

#### Scenario: An alias that matches a guest
- **WHEN** a participant whose alias equals the name of a guest of the organisation applies
- **THEN** the application is decided as any other, with no coincidence check, flag or block

#### Scenario: A team tournament
- **WHEN** a participant applies to a team tournament
- **THEN** the application is rejected stating that teams are entered by the organiser

#### Scenario: A private tournament
- **WHEN** a participant applies to a private tournament by its identifier
- **THEN** the response is the same not found as for an unknown tournament

### Requirement: A participant has one active entry per tournament
A participant SHALL have at most one waiting or admitted entry per tournament. Applying again while one is active SHALL return that entry, unchanged, whatever the request's identifier. A participant whose entry ended MAY apply again; the new entry SHALL keep no earlier priority.

#### Scenario: A repeated application
- **WHEN** a participant with a waiting entry applies again to the same tournament
- **THEN** the response is their existing entry, and the field has no additional entry

### Requirement: A participant cancels their own entry before start
A participant SHALL be able to cancel their own waiting or admitted entry before the competition starts, stating its revision. The cancellation SHALL record the cause "participant", the participant and the time. A freed slot SHALL follow the tournament's policy, as for an owner's cancellation. Cancelling another person's entry SHALL answer as not found. While the schedule is published, the cancellation SHALL be rejected stating that the organiser must be contacted.

#### Scenario: Cancelling frees a slot
- **WHEN** an admitted participant cancels their entry in a full tournament with automatic admission and a waiting entry
- **THEN** their entry is cancelled with cause "participant" and the first waiting entry is admitted

#### Scenario: Applying again after cancelling
- **WHEN** a participant who cancelled applies again while registration is open
- **THEN** a new entry is created at the end of the queue

#### Scenario: The schedule is published
- **WHEN** a participant cancels while the tournament's schedule is published
- **THEN** the cancellation is rejected stating that the organiser must be contacted, and the entry is unchanged

### Requirement: The participant sees their entry's actual state
The tournament page SHALL show a signed-in participant their current entry's state and permitted next action: apply, admitted, waiting for capacity, waiting for approval, not admitted by the organiser, cancelled by them or by the organiser, or none, with no waiting position and no optimistic admission before the response. A waiting state SHALL say that no place is secured. When the response to an application is lost, the page SHALL reread the participant's entry and show its actual state.

#### Scenario: The last slot was taken first
- **WHEN** a participant applies after the last slot was taken
- **THEN** the page shows their entry waiting with "capacity full" and that no place is secured

#### Scenario: A lost response
- **WHEN** the response to a participant's application is lost and they choose to check again
- **THEN** the page shows the entry as Registration holds it, and no second entry is created
