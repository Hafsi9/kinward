# Kinward

Kinward makes follow-up phone calls to people after they leave addiction treatment. It checks in using
evidence-based questions, walks through the person's own recovery plan with them, and when someone is struggling, it calls
people from their own support circle (like their sponsor) and connects them live on the same call. Counselors
see alerts and summaries on a dashboard.

Kinward is a follow-up and connection tool designed to work under licensed counselors.
It does not provide therapy or medical advice.

Built for the Twilio Voice AI Hackathon (Track 1). All people and the "Harbor Recovery Center" in this demo are made up.

## Project layout

- `web/` : the counselor dashboard (React + Vite). Uses made-up data for now.
- `server/` : coming next. The Node server that talks to Twilio and the AI.

## Run the dashboard on your computer

You need Node.js installed (version 18 or newer).

```
cd web
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173

## Screens

- **Today**: alerts, today's calls, and live calls with a demo call you can step through
- **People**: everyone enrolled, with search, filters and a My people / Everyone switch
- **Add person**: enrollment form with consent, call schedule, their plan and support circle
- **Person page**: check-in history, next calls, their plan, support circle and privacy
- **Settings**: call schedule, the agent, alerts, locked safety rules, privacy, team and center details
