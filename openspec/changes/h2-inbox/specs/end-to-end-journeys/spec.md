## MODIFIED Requirements

### Requirement: The critical journeys are covered
The suite SHALL cover these journeys, each as one test named as a sentence:

1. A visitor on the public page follows Organiser workspace to the admin application.
2. A signed-out person opening a deep link signs in and returns to that address.
3. A newcomer creates an organisation, lands in its workspace with the created notice, and sees its name in the rail.
4. An owner of two organisations switches through the selector, and another tab of the application reloads into its own organisation.
5. A person opening another owner's organisation by its address sees the generic denial, with nothing of that organisation.
6. A person not assigned to Herald is shown "Herald access is by invitation".
7. A session that expires while a person types sees "Sign in again", with their input kept for copying and nothing submitted.
8. Leaving the creation form with typed input asks first, and declining keeps the page and the input.
9. Signing out reloads the application's other tabs and asks for sign-in again.
10. An owner creates a draft tournament with only a title, sees what it lacks for publication, completes it, reviews it and publishes it, and the list shows it as published with registration not open.
11. An owner saving a tournament that changed in another tab sees the conflict with their input kept, and the other tab's change is intact.
12. An owner opens the registration of a published tournament, sees it open in the list, closes it and reopens it.
13. An owner enters players in an individual tournament with automatic admission until it is full, sees the next one wait, cancels an admitted entry and sees the waiting one admitted.
14. An owner enters teams in a team tournament with manual admission, is warned of a possible duplicate team and enters the existing one, and admits a pending team.
15. An owner builds a team's roster to its minimum, is stopped from adding a player who is on another team's roster, and sees the team's roster complete.
16. An owner checks in two admitted players, undoes one of the check-ins, and sees the entries page count 1 of 2 checked in.
17. An owner marks a pending player absent, generates a schedule for five players with one rest each, publishes it, withdraws it with a reason and publishes it again.
18. An owner sees a team tournament's start blocked by an incomplete roster, completes the roster, starts the competition and is stopped from adding a player to the frozen roster.
19. An owner records a team match's lineups from seven-player frozen rosters, is stopped from starting with four starters on one side, completes the lineup and starts the match, which locks both lineups.
20. An owner records a win in an individual match, which starts and resolves it in one step, records a draw in another, and sees both results on the schedule.
21. An owner records a concession before play, a double absence and a no contest with its reason, and sees each cause on the schedule with no score and no appearances.
22. An owner records the results of a four-player league and reads its standings, with two players sharing a position and one player's points traced to its results.
23. An owner withdraws a player during the competition with a reason, sees the player's unplayed matches resolved as absences and the player flagged in the standings, and sees round 1 completed in the operations summary.
24. An owner corrects a recorded win to a draw with a reason, reviews the impact on points and standings before confirming, and sees the corrected result with its earlier version in the match history.
25. An owner reviews the standings of a fully resolved league, finalises it, sees them final, then reopens it with a reason, corrects a result and finalises again with the earlier final revision kept.
26. An owner postpones a published tournament's planned start through the dates preview, cancels another running tournament with a reason, sees its unresolved matches voided and no champion, and archives it.
27. An owner reads a tournament's change log with the admissions, the published schedule, a postponed start with its old and new times and the cancellation, each with who, when and why.
28. A visitor opens a public tournament's link, reads its rounds and standings with aliases only, and after the owner makes it private sees the same "not available" page as for an unknown link.
29. An owner grants a pilot application access to one tournament's result operations, sees the grant listed, and revokes it.
30. An independent client runs a four-player league through the API, repeats a result after losing the response and gets the original receipt, and reads the same final standings as the admin application.
31. A visitor reading a public tournament creates a participant account, chooses an alias and returns to that tournament, and as a participant is refused organisation creation and the admin application.
32. A visitor filters the tournament directory by game and team entry, resets the filters and opens a listed tournament, and an unlisted tournament never appears in the results while its link still opens.
33. Two participants apply for the last slot of an individual tournament: one is admitted and the other waits with "capacity full"; applying again returns the same entry; the admitted participant cancels and the waiting one is admitted.
34. An admitted participant checks in from My competitions, undoes it and checks in again, the organiser's entries page counts the check-in, and a waiting participant's entry offers no check-in.
35. A waiting participant is promoted when the owner cancels an admitted entry, sees one unread notice, opens it and reaches the tournament showing the entry admitted, and the unread count clears.

#### Scenario: Each journey checks what the person sees
- **WHEN** a journey runs
- **THEN** it asserts on roles, labels and text a person perceives, not on implementation details such as CSS classes or stored state
