// Kinward phone server.
// Twilio calls the person, then streams the call to us over a WebSocket (Conversation Relay).
// We pass the person's words to June (Claude) and send June's words back to be spoken.
// Built from Twilio's Anthropic starter kit (MIT license, github.com/pkamp3/cr-anthropic-demo).
import "dotenv/config";
import Fastify from "fastify";
import fastifyWs from "@fastify/websocket";
import fastifyFormBody from "@fastify/formbody";
import twilio from "twilio";
import { getPerson, buildInstructions, openingLine } from "./people.js";
import { respond, interrupt, MODEL } from "./agent.js";
import { events } from "./tools.js";

const PORT = Number(process.env.PORT || 8080);
const DOMAIN = process.env.PUBLIC_DOMAIN; // your ngrok or Railway address, without https://
const calls = new Map(); // live calls by Twilio call id

const escapeXml = (s) => String(s).replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]);

const app = Fastify();
app.register(fastifyFormBody);
app.register(fastifyWs);

// Lets the dashboard (running on localhost:5173) read from this server.
app.addHook("onSend", async (req, reply) => {
  reply.header("Access-Control-Allow-Origin", process.env.DASHBOARD_ORIGIN || "http://localhost:5173");
  reply.header("Access-Control-Allow-Headers", "Content-Type");
});

app.get("/health", async () => ({ ok: true, model: MODEL }));

// Everything June has done (check-ins, alerts, supporter calls). The dashboard will read this.
app.get("/api/events", async () => events);

// Start a call. Body: { "personId": "marcus" }. It rings TEST_PHONE, never the fake demo numbers.
app.post("/calls", async (req, reply) => {
  const person = getPerson(req.body?.personId);
  if (!person) return reply.code(404).send({ error: "Unknown person" });
  if (!DOMAIN) return reply.code(500).send({ error: "Set PUBLIC_DOMAIN in .env" });
  const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  const call = await client.calls.create({
    to: process.env.TEST_PHONE,
    from: process.env.TWILIO_PHONE_NUMBER,
    url: `https://${DOMAIN}/twiml?personId=${encodeURIComponent(person.id)}`,
  });
  return { started: true, callSid: call.sid };
});

// Twilio asks this address what to do once the call is answered: connect it to our WebSocket.
app.all("/twiml", async (req, reply) => {
  const person = getPerson(req.query.personId) || getPerson("marcus");
  const voice = person.voice === "theo" ? process.env.VOICE_THEO : process.env.VOICE_JUNE;
  const voiceAttrs = voice ? ` ttsProvider="${escapeXml(process.env.TTS_PROVIDER || "ElevenLabs")}" voice="${escapeXml(voice)}"` : "";
  reply.type("text/xml").send(
    `<?xml version="1.0" encoding="UTF-8"?><Response><Connect>` +
      `<ConversationRelay url="wss://${DOMAIN}/ws" welcomeGreeting="${escapeXml(openingLine(person))}"${voiceAttrs}>` +
      `<Parameter name="personId" value="${escapeXml(person.id)}"/>` +
      `</ConversationRelay></Connect></Response>`
  );
});

app.register(async (instance) => {
  instance.get("/ws", { websocket: true }, (ws) => {
    let call = null;
    const send = (msg) => ws.readyState === 1 && ws.send(JSON.stringify(msg));

    ws.on("message", (raw) => {
      const msg = JSON.parse(raw);
      switch (msg.type) {
        case "setup": {
          const person = getPerson(msg.customParameters?.personId) || getPerson("marcus");
          call = {
            id: msg.callSid,
            person,
            instructions: buildInstructions(person),
            history: [],
            queue: Promise.resolve(),
            hangUp() {
              call.ended = true;
            },
          };
          calls.set(call.id, call);
          console.log(`Call ${call.id} started with ${person.fullName}`);
          break;
        }
        case "prompt":
          if (!call) return;
          console.log(`${call.person.firstName}: ${msg.voicePrompt}`);
          // One reply at a time, in order.
          call.queue = call.queue.then(async () => {
            try {
              await respond(call, msg.voicePrompt, (piece) => send({ type: "text", token: piece, last: false }));
            } catch (err) {
              console.error("Reply failed:", err.message);
              send({ type: "text", token: "Sorry, I lost my train of thought. Could you say that again?", last: false });
            }
            send({ type: "text", token: "", last: true });
            // Give the goodbye time to finish playing before hanging up.
            if (call.ended) setTimeout(() => send({ type: "end" }), 4000);
          });
          break;
        case "interrupt":
          if (call) interrupt(call, msg.utteranceUntilInterrupt);
          break;
        case "error":
          console.error("Twilio reported:", msg.description);
          break;
        default:
          break;
      }
    });

    ws.on("close", () => {
      if (call) {
        console.log(`Call ${call.id} closed`);
        calls.delete(call.id);
      }
    });
  });
});

app.listen({ port: PORT, host: "0.0.0.0" }).then(() => {
  console.log(`Kinward server on http://localhost:${PORT} (model ${MODEL})`);
  if (!DOMAIN) console.log("PUBLIC_DOMAIN is not set yet. Phone calls need it; text mode does not.");
});
