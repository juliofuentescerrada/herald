## ADDED Requirements

### Requirement: An owner rejects a waiting participant entry
An owner SHALL be able to reject a waiting participant entry with a reason, stating its revision. The reason SHALL be required after trimming, at most 500 characters and private to the organisation. Rejecting SHALL end the entry with the cause "rejected", record the acting person and time, and promote nothing. The participant SHALL see that the organiser did not admit the entry, without the reason, and MAY apply again as a new entry. Guest entries SHALL NOT be rejected; the owner cancels them.

#### Scenario: Rejecting a participant
- **WHEN** an owner rejects a waiting participant entry with a reason
- **THEN** the entry ends with cause "rejected", the participant sees "Not admitted by the organiser" without the reason, and may apply again

#### Scenario: Rejecting needs a reason
- **WHEN** an owner rejects a waiting participant entry with an empty reason
- **THEN** the rejection is rejected naming the reason as required, and the entry is unchanged

### Requirement: The entries page shows participant entries
The entries page SHALL list participant entries in the same groups and order as guest entries, each with its recorded alias and an "Account" label, and SHALL offer the owner the same admission and cancellation actions, plus Reject for a waiting participant entry. Cancelled participant entries SHALL show their cause: owner, participant, rejected, absent at start or tournament cancelled.

#### Scenario: An owner sees a participant's entry
- **WHEN** an owner opens the entries page of a tournament where a participant has applied
- **THEN** the entry appears with the participant's alias and the "Account" label, with Admit and Reject while it waits
