# Research behind Kinward

Kinward's design choices come from published research. This file lists each source and what it shaped.

**A note on limits:** this research supports the approach. Kinward itself is a hackathon prototype and has not been tested with real patients.

## 1. Why the weeks after treatment matter

**Mortality among drug users after discharge from inpatient treatment (Ravndal & Amundsen, 2010, Norway)**
https://pubmed.ncbi.nlm.nih.gov/20022184/
Overdose death risk was 15.7 times higher in the first 4 weeks after leaving inpatient treatment.
*Shaped:* the most frequent calls happen in the first weeks.

**Opioid agonist treatment and fatal overdose risk (Krawczyk et al., 2020, Addiction)**
https://pmc.ncbi.nlm.nih.gov/articles/PMC7426244
Summary from Penn State Evidence-to-Impact: https://evidence2impact.psu.edu/resources/preventing-overdose-deaths-during-high-risk-transition-periods
Overdose risk is much higher in the month after ending treatment, for people with and without medication.
*Shaped:* Kinward covers both residential discharge and outpatient care.

## 2. Why phone calls, and what the calls should contain

**Extended telephone continuing care for alcohol dependence (McKay et al.)**
https://pmc.ncbi.nlm.nih.gov/articles/PMC3082847
Telephone continuing care improved outcomes. Short calls with monitoring only, and no counseling, mostly did not.
*Shaped:* Ava does more than ask questions. She walks through the person's own recovery plan and connects them to people.

**Telephone continuing care compared with face-to-face care (McKay et al., 2005)**
https://integrationacademy.ahrq.gov/bibcite/export/ris/bibcite_reference/7551
Weekly phone contacts were studied as an alternative to more intensive in-person care.
*Shaped:* the weekly call rhythm after the first week.

**Telephone Monitoring and Counseling with incentives (McKay et al.)**
https://pmc.ncbi.nlm.nih.gov/articles/PMC3938091
Continuing care works best when it lasts longer and the program actively reaches out.
*Shaped:* Kinward calls the person, instead of waiting for them to call, and keeps calling for up to a year.

**Betty Ford Center Focused Continuing Care**
https://pmc.ncbi.nlm.nih.gov/articles/PMC2736045
A treatment center used phone calls to support patients after residential treatment.
*Shaped:* proof that real programs already use follow-up calls.

## 3. Why the support circle

**Voices of Hope: telephone recovery support (University of Kentucky)**
https://scholars.uky.edu/en/publications/voices-of-hope-a-feasibility-study-of-telephone-recovery-support/
Volunteers made weekly support calls. Only 35.7% of calls were completed, and participants asked for more contact.
*Shaped:* AI can make calls reliably at scale, so humans can spend their time on the moments that need them.

**Peer recovery support services: systematic review (Eddie et al., 2019)**
https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.01052/full
Peer support shows promise for lower substance use and better treatment retention. Study quality is mixed.
*Shaped:* sponsors and peers are part of the support circle.

## 4. Research on AI support itself

**Who engages and what they disclose in AI check-in calls (Chin et al., 2026, JMIR)**
https://www.jmir.org/2026/1/e109721
Studied real AI check-in calls in Seoul. LLM-based calls with open questions and memory got more engagement and more honest sharing. Fixed scripts got short replies. Keyword-only risk detection missed many signs of distress.
*Shaped:* open questions with follow-ups, memory of past calls, one gentle follow-up on "I'm fine," and risk judged from the whole conversation.

**NAVER CLOVA CareCall (South Korea)**
https://www.navercorp.com/en/media/pressReleasesDetail?seq=30782
AI calls people living alone each week. Results go to local officials, who follow up in person.
*Shaped:* the model of AI making the call and humans taking action.

**Woebot for substance use: randomized trial (Prochaska et al.)**
https://pmc.ncbi.nlm.nih.gov/articles/PMC8423936
An AI chat app reduced substance use compared with a waitlist.
*Shaped:* evidence that AI support can help in recovery. Kinward stays away from therapy techniques because of the laws below.

**APA Health Advisory on generative AI chatbots and wellness apps (2025)**
https://apa.org/topics/artificial-intelligence-machine-learning/health-advisory-chatbots-wellness-apps
AI is limited in a crisis and should avoid creating dependency.
*Shaped:* crises go straight to humans, and Ava's goal is to connect people to people.

## 5. Laws on AI in mental health

**Illinois Wellness and Oversight for Psychological Resources Act (2025)**
https://idfpr.illinois.gov/dpr/artificial-intelligence-and-therapy.html
Therapy must come from licensed professionals. AI is allowed in administrative and supplementary roles.
*Shaped:* Kinward is a follow-up and connection tool used by licensed counselors. Ava does no therapy, makes no diagnosis, and gives no advice of her own.

## 6. What Ava says in a crisis

**#BeThe1To action steps (988 Suicide & Crisis Lifeline)**
https://988lifeline.org/help-someone-else/
Five steps for helping someone in crisis: Ask, Be there, Help keep them safe, Help them connect, Follow up.
*Shaped:* Ava's crisis flow. She asks directly about safety, stays on the line, helps connect the person to 988 or 911, and the counselor follows up.

**What 988 counselors do first (Harvard Health)**
https://www.health.harvard.edu/mindscape/for-young-people/getting-help/what-to-do-in-a-mental-health-crisis
A 988 counselor greets the caller and asks if they are safe, then listens.
*Shaped:* Ava asks "Are you safe right now?" early, in plain words.

**Safe messaging (Live On Utah)**
https://liveonutah.org/?p=2775
Safe messaging encourages hope and help-seeking.
*Shaped:* Ava's crisis words focus on hope and on getting help now.

## 7. Words Ava uses about addiction

**Words Matter (NIDA)**
https://nida.nih.gov/nidamed-medical-health-professionals/health-professions-education/words-matter-terms-to-use-avoid-when-talking-about-addiction
Use person-first language, like "person with a substance use disorder" instead of "addict."
**NIH Style Guide: Alcohol and Substance Use**
https://www.nih.gov/nih-style-guide/alcohol-substance-use
Use "return to use" instead of stigmatizing words.
*Shaped:* Ava's vocabulary. She says "return to use" or "a slip," uses the person's own words for themselves, and avoids labels like "addict," "clean," or "dirty."

## 8. Warning signs behind the risk levels

**Relapse Prevention and the Five Rules of Recovery (Melemis, 2015, Yale Journal of Biology and Medicine)**
https://pmc.ncbi.nlm.nih.gov/articles/PMC4553654/
Relapse is a gradual process with stages: emotional, mental, then physical. Early stages are the best time to act.
Emotional stage signs: bottling up emotions, isolating, skipping meetings, going but not sharing, poor eating and sleep.
Mental stage signs: cravings, thinking about people and places tied to past use, glamorizing past use, bargaining, lying.
*Shaped:* the risk levels.
- Steady: no warning signs.
- Watch: emotional stage signs, like poor sleep, isolating, or skipped meetings.
- At risk: mental stage signs, like strong or frequent cravings, plans to see people tied to past use, or bargaining. Also a recent return to use.
- Danger: thoughts of suicide, a plan to use alone, or an overdose. After time away, tolerance is lower, so a return to use carries real overdose risk (see section 1).
