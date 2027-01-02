// One "turn" of the conversation: the person said something, June replies.
// June's words stream out as they are written, so speech starts right away.
// If June uses tools, we run them, give her the results, and let her keep talking.
import Anthropic from "@anthropic-ai/sdk";
import { toolDefinitions, runTool } from "./tools.js";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
export const MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5";

// call: { id, person, instructions, history: [] }
// speak(text): sends a piece of June's words out (to the phone, or the screen in text mode)
export async function respond(call, personSaid, speak) {
  call.history.push({ role: "user", content: personSaid });

  for (let round = 0; round < 5; round++) {
    let spoken = "";
    const stream = anthropic.messages.stream({
      model: MODEL,
      max_tokens: 400,
      system: call.instructions,
      tools: toolDefinitions,
      messages: call.history,
    });
    call.currentStream = stream;
    stream.on("text", (piece) => {
      spoken += piece;
      speak(piece);
    });

    let message;
    try {
      message = await stream.finalMessage();
    } catch (err) {
      if (stream.aborted) {
        // The person talked over June. Keep only what they heard.
        const heard = cutAt(spoken, call.heardUntil);
        if (heard) call.history.push({ role: "assistant", content: [{ type: "text", text: heard }] });
        return;
      }
      throw err;
    } finally {
      call.currentStream = null;
    }

    call.history.push({ role: "assistant", content: message.content });
    if (message.stop_reason !== "tool_use") return;

    // Run every tool June asked for, then send all results back together.
    const results = [];
    for (const block of message.content) {
      if (block.type !== "tool_use") continue;
      const output = await runTool(block.name, block.input, call);
      results.push({ type: "tool_result", tool_use_id: block.id, content: output });
    }
    call.history.push({ role: "user", content: results });
    if (call.ended) return;
  }
}

// Called when the person starts talking while June is speaking.
// heardText is what Twilio had already spoken aloud.
export function interrupt(call, heardText) {
  call.heardUntil = heardText;
  if (call.currentStream) {
    call.currentStream.abort(); // respond() saves the heard part
    return;
  }
  // June had finished writing; trim her last message to what was heard.
  for (let i = call.history.length - 1; i >= 0; i--) {
    const msg = call.history[i];
    if (msg.role !== "assistant" || !Array.isArray(msg.content)) continue;
    const block = msg.content.find((b) => b.type === "text");
    if (block) block.text = cutAt(block.text, heardText) || block.text;
    return;
  }
}

function cutAt(text, heard) {
  if (!heard) return text;
  const at = text.indexOf(heard);
  return at === -1 ? text : text.slice(0, at + heard.length);
}
