## ADDED Requirements

### Requirement: The tournament page offers the next action
The public tournament page SHALL show one next-action area. A visitor who is signed out SHALL be offered to sign in to apply while an individual tournament's registration is open, and SHALL return to the page afterwards. A team tournament SHALL say that teams are entered by the organiser and offer no self-service action. A tournament whose registration is not open or closed, or which is cancelled, SHALL state it with no action. The area SHALL be rendered after the page in the browser, and the server-rendered page SHALL stay anonymous.

#### Scenario: A signed-out visitor on an open tournament
- **WHEN** a signed-out visitor opens an individual tournament whose registration is open
- **THEN** the page offers to sign in to apply, and after sign-in they return to it with Apply available

#### Scenario: Registration closed
- **WHEN** a signed-in participant without an entry opens a tournament whose registration is closed
- **THEN** the page states that registration is closed and offers no action
