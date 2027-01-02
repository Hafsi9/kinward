# Kinward server

Runs the phone calls. Twilio Conversation Relay turns speech into text and back, and Claude (Haiku 5.5) plays June or Theo using the instructions in `src/instructions.md`.

Built from Twilio's Anthropic starter kit (MIT license): https://github.com/pkamp3/cr-anthropic-demo

## Setup

```
cd server
npm install
copy .env.example .env
```

Then open `.env` and fill in your keys.

## Text test (no phone needed)

```
npm run chat
npm run chat -- jamal
```

You play the person. June replies by text and uses her tools, which are shown in the log.

## Phone calls

1. Start ngrok: `ngrok http 8080`, and copy the address into `PUBLIC_DOMAIN` in `.env`.
2. Start the server: `npm start`
3. Start a call (in a second PowerShell window):

```
Invoke-RestMethod -Method Post -Uri http://localhost:8080/calls -ContentType "application/json" -Body '{"personId":"marcus"}'
```

Calls only ring `TEST_PHONE`. The demo people have fake numbers, and emergency numbers are never dialed.

## Files

- `src/server.js`: phone server (starts calls, connects them to June)
- `src/agent.js`: sends the conversation to Claude and runs tools
- `src/tools.js`: June's actions (save check-in, call support circle, alert counselor, and more)
- `src/instructions.md`: how June and Theo behave on calls
- `src/people.js` and `data/people.json`: made-up demo people
- `src/chat.js`: text test mode
