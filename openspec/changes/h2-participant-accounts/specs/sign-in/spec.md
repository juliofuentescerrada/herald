## MODIFIED Requirements

### Requirement: Only assigned people sign in
The admin application SHALL require a session for every route. Sign-in SHALL go through the external account provider configured for Herald, and only people the platform operator has assigned to Herald's application SHALL obtain access. Herald SHALL offer no self-service registration for the admin application; participant accounts are created only through the public application (`participant-accounts`) and never grant the organiser role. The provider SHALL refuse a person not assigned to Herald's admin application on its own page. A person who signs in but whose token lacks Herald's organiser role SHALL see the reviewed "access is by invitation" state, with sign-out and use-another-account actions and no organisation content or creation path.

#### Scenario: An assigned person signs in
- **WHEN** an assigned person opens the admin application without a session and completes sign-in
- **THEN** they return to the address they asked for, now with a session

#### Scenario: An unassigned person signs in
- **WHEN** a person the provider authenticates is not assigned to Herald's admin application
- **THEN** the provider refuses the sign-in on its own page and Herald receives no session

#### Scenario: A signed-in person lacks the organiser role
- **WHEN** a signed-in person's token carries no organiser role, so the API answers 403
- **THEN** the admin application shows the not-assigned state and offers no organisation content, creation or Organise action

#### Scenario: Sign-in fails or is cancelled
- **WHEN** the provider returns an error or the person cancels
- **THEN** the admin application shows the reviewed failed or cancelled state with a retry action and no protected content

### Requirement: The API authenticates every admin request
Every endpoint in the admin group SHALL require a bearer token issued by the configured directory for Herald's API, unexpired, and carrying the application role that assignment grants. Endpoints in the participant group SHALL require a valid token for Herald's API and no role (`participant-accounts`). Endpoints in the public group SHALL remain anonymous. A request that fails these checks SHALL receive 401 (no or invalid token) or 403 (valid token without the role) and SHALL reach no handler.

#### Scenario: An admin endpoint without a token
- **WHEN** an admin endpoint is called without a bearer token
- **THEN** the response is 401 and no handler runs

#### Scenario: A token without the assignment role
- **WHEN** an admin endpoint is called with a valid token that lacks Herald's application role
- **THEN** the response is 403 and no handler runs

#### Scenario: An endpoint without an authorisation decision
- **WHEN** an endpoint in the admin group allows anonymous access
- **THEN** a host test fails naming the endpoint
