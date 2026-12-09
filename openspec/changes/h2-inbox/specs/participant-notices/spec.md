## ADDED Requirements

### Requirement: A participant is notified of changes to their entry they did not make
Notifications SHALL create an in-app notice for the participant whose entry was admitted by the organiser, promoted from the waiting list, not admitted by the organiser, cancelled by the organiser, marked absent at start, or cancelled because the tournament was cancelled. It SHALL create none for an admission on applying, for the participant's own cancellation, or for a guest entry. A notice SHALL hold the kind, the tournament, the entry and its revision and the time, and no private reason or other private text.

#### Scenario: A promotion
- **WHEN** an admitted entry is cancelled and a participant's waiting entry is promoted
- **THEN** that participant has one unread notice saying they have a place because a place became free

#### Scenario: A rejection
- **WHEN** the organiser rejects a participant's waiting entry with a reason
- **THEN** the participant has a notice that the organiser did not admit the entry, without the reason

#### Scenario: The participant's own cancellation
- **WHEN** a participant cancels their own entry
- **THEN** no notice is created

### Requirement: A fact gives one notice per recipient and channel
Each notice SHALL be keyed on its entry, the entry's revision, its recipient and its channel. An event delivered again or replayed SHALL create no further notice. A failure to create or read a notice SHALL NOT change any entry.

#### Scenario: A redelivered event
- **WHEN** the same promotion event is delivered twice
- **THEN** the participant has one notice for it

### Requirement: A participant reads their notices
A signed-in participant SHALL see their notices newest first, unread ones distinguished in words as well as appearance, with the unread count in the header. Opening a notice SHALL mark it read and go to its tournament's page, whose own access rules apply. Marking all as read SHALL clear the count. Reading a notice SHALL confirm, accept or change nothing else. A participant SHALL see only their own notices; another person's notice SHALL answer as not found.

#### Scenario: Opening a notice
- **WHEN** a participant with one unread notice opens it
- **THEN** it is marked read, the header count clears, and the tournament page shows the entry's current state

#### Scenario: No notices
- **WHEN** a participant without notices opens Notices
- **THEN** the page says there are no notices yet

#### Scenario: The tournament became private
- **WHEN** a participant opens a notice whose tournament has since become private
- **THEN** the notice is listed and its link shows "This tournament is not available"
