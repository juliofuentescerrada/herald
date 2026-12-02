## ADDED Requirements

### Requirement: Notifications is a consumer only
The Notifications module SHALL consume integration events from `Herald.Contracts` and SHALL publish none that another module consumes. No other module SHALL call it or reference it. Its only endpoints SHALL be the participant's own notice reads and read marks.

#### Scenario: The boundary check
- **WHEN** the architecture tests run
- **THEN** they fail if any module references Notifications or if Notifications publishes an integration event
