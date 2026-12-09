## ADDED Requirements

### Requirement: Anyone can create a participant account
The public application SHALL let anyone create an account and sign in through Herald's own sign-up and sign-in flow of the configured provider, and only with an external identity provider: Discord, until another is added. The flow SHALL offer no local account or e-mail passcode. A participant account SHALL grant no Organiser role, organisation membership, organisation creation or access to organisation records. A person SHALL remain keyed on the provider's directory and object identifiers.

#### Scenario: A visitor creates an account
- **WHEN** a visitor chooses Sign in in the public application and completes the sign-up with their Discord account
- **THEN** they return to the page they were on, signed in as a participant

#### Scenario: A participant cannot create an organisation
- **WHEN** a participant's token is used to create an organisation or to call any admin endpoint
- **THEN** the request is refused with 403 and reaches no handler

#### Scenario: A participant opens the admin application
- **WHEN** a participant without assignment to the admin application signs in there
- **THEN** the provider refuses them and Herald shows "Herald access is by invitation", with no organisation content or creation path

### Requirement: A participant chooses a display alias
A participant SHALL choose a display alias before any participant action, and MAY change it. The alias SHALL be required after trimming and at most 80 characters, and SHALL NOT be required to be unique. The provider's display name SHALL NOT be used as the alias, and the alias SHALL NOT be used for identity or lookup. Saving SHALL state the revision it was based on; a save based on an older revision SHALL be rejected as a conflict.

#### Scenario: First sign-in asks for an alias
- **WHEN** a participant without an alias signs in from a tournament page
- **THEN** they are asked to choose an alias and, once it is saved, return to that tournament page

#### Scenario: An empty alias is rejected
- **WHEN** a participant saves an alias of only spaces
- **THEN** the save is rejected naming the alias as required, and the previous alias is kept

#### Scenario: Two participants share an alias
- **WHEN** two participants choose the same alias
- **THEN** both saves succeed and they remain two persons

### Requirement: Participant endpoints act for the signed-in person
Endpoints in the participant group SHALL require a valid token for Herald's API and no role, SHALL have no organisation context and SHALL act only for the signed-in person. A request without a valid token SHALL receive 401 and reach no handler.

#### Scenario: A participant endpoint without a token
- **WHEN** a participant endpoint is called without a bearer token
- **THEN** it answers 401 and reaches no handler

### Requirement: Server rendering never holds a participant session
The public application SHALL keep participant sign-in in the browser. Server-rendered pages SHALL be rendered anonymously, with no token, and pages that need a participant session SHALL be rendered in the browser.

#### Scenario: A signed-in participant reloads a public page
- **WHEN** a signed-in participant reloads a public tournament page
- **THEN** the server renders it anonymously and the browser then shows the account menu
