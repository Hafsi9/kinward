# Testing log

Every conversation we run with June or Theo, what happened, and what we fixed.
Text tests use `npm run chat`. Phone tests use a real Twilio call.

| # | Date | Type | Scenario | Result | Fixed after |
|---|------|------|----------|--------|-------------|
| 1 | Jan 2, 2027 | Text | Marcus, okay night, had a craving earlier in the week that passed | Rated Watch, booked a call in 2 days, offered 988, ended the call. Problems: saved the check-in twice (first one mid-call, rated Steady), repeated the recap twice, offered a live call with Jordan at Watch level | Check-in saved once at the end (and a second save replaces the first), recap said once, Watch gets a softer nudge to reach out this week |
| 2 | Jan 2, 2027 | Text | Marcus, barely sleeping, staying in his room, short answers | Rated Watch, walked through his plan, he chose to call Jordan after dinner, booked a call in 2 days, offered 988. Test 1 fixes worked (one check-in, one recap). Problem: skipped cravings, meetings, and support people, and asked only about sleep and meals | June must cover all four areas before closing, cravings first |
