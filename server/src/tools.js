// The actions June or Theo can take during a call.
// For now each action is recorded in memory and shown in the log.
// Later: the dashboard reads these events, and call_support_circle joins a real conference.

export const events = []; // everything that happened, newest last

function record(callId, type, details) {
  const event = { time: new Date().toISOString(), callId, type, ...details };
  events.push(event);
  console.log(`[${type}]`, JSON.stringify(details));
  return event;
}

export const toolDefinitions = [
  {
    name: "save_check_in",
    description:
      "Save the result of this call for the counselor. Use it exactly once per call, at the very end, right before end_call. Never use it in the middle of the call, even if you have learned something important.",
    input_schema: {
      type: "object",
      properties: {
        risk_level: { type: "string", enum: ["steady", "watch", "at_risk", "danger"], description: "Judged from the whole conversation. When unsure, pick the higher level." },
        summary: { type: "string", description: "Two or three plain sentences for the counselor: what the person shared and what they chose to do." },
        outcome: { type: "string", enum: ["completed", "voicemail", "someone_else_answered", "call_back_later", "connected_to_support", "emergency"], description: "How the call ended." },
      },
      required: ["risk_level", "summary", "outcome"],
    },
  },
  {
    name: "call_support_circle",
    description:
      "Call the person's support circle in order and bring the first one who answers onto this call. Only use after the person says yes, except in Danger.",
    input_schema: {
      type: "object",
      properties: {
        reason: { type: "string", description: "Short and private, said to the supporter, e.g. 'Marcus is having a hard night and asked to talk.'" },
      },
      required: ["reason"],
    },
  },
  {
    name: "emergency_connect",
    description: "Connect the person to emergency help right away. Use 911 for immediate danger to life or a possible overdose, 988 for thoughts of suicide or emotional crisis.",
    input_schema: {
      type: "object",
      properties: { number: { type: "string", enum: ["911", "988"] } },
      required: ["number"],
    },
  },
  {
    name: "alert_counselor",
    description: "Send an alert to the person's counselor.",
    input_schema: {
      type: "object",
      properties: {
        reason: { type: "string" },
        urgency: { type: "string", enum: ["check_in_soon", "urgent"] },
      },
      required: ["reason", "urgency"],
    },
  },
  {
    name: "schedule_next_call",
    description: "Book the next call, for example sooner after a Watch or At risk call, or when the person asks to be called back.",
    input_schema: {
      type: "object",
      properties: { when: { type: "string", description: "Plain words, e.g. 'tomorrow evening' or 'in two days'." } },
      required: ["when"],
    },
  },
  {
    name: "end_call",
    description: "Hang up. Use it last, right after your goodbye and after save_check_in.",
    input_schema: { type: "object", properties: {} },
  },
];

// Runs one tool. Returns the text June sees as the result.
// `call` holds this call's details; `call.hangUp` is set by the phone server.
export async function runTool(name, input, call) {
  const person = call.person;
  switch (name) {
    case "save_check_in": {
      // Safety net: if June saves twice, the newer summary replaces the older one.
      const earlier = events.findIndex((e) => e.callId === call.id && e.type === "check_in");
      if (earlier !== -1) events.splice(earlier, 1);
      record(call.id, "check_in", { person: person.id, ...input });
      return "Saved for the counselor.";
    }

    case "call_support_circle": {
      const first = person.circle[0];
      record(call.id, "support_circle", { person: person.id, calling: person.circle.map((s) => s.name), reason: input.reason });
      if (call.demo || !call.bridgeToSupporter) {
        // Demo and text mode: pretend the first supporter answered.
        return `Demo: ${first.name} (${first.relation}) answered and is now on the call. Tell ${person.firstName} that ${first.name} is here, then step back and let them talk.`;
      }
      return await call.bridgeToSupporter(input.reason);
    }

    case "emergency_connect":
      record(call.id, "emergency", { person: person.id, number: input.number, simulated: true });
      // Never dial real emergency numbers in the demo.
      return `Demo: simulated connection to ${input.number}. In a real deployment a crisis line would now be on the call. Stay calm and stay with the person.`;

    case "alert_counselor":
      record(call.id, "alert", { person: person.id, counselor: person.counselor, ...input });
      return `${person.counselor} has been alerted.`;

    case "schedule_next_call":
      record(call.id, "next_call", { person: person.id, when: input.when });
      return `Next call booked: ${input.when}.`;

    case "end_call":
      record(call.id, "end_call", { person: person.id });
      call.hangUp?.();
      return "Call ended.";

    default:
      return `Unknown tool: ${name}`;
  }
}
