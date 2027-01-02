// Text mode: talk to June by typing, with no phone and no Twilio.
// Run:  npm run chat            (Marcus, June's voice)
//       npm run chat -- jamal   (Jamal, Theo's voice)
// Uses your Anthropic credit only. Type "quit" to stop.
import "dotenv/config";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { getPerson, buildInstructions, openingLine, agentName } from "./people.js";
import { respond } from "./agent.js";

if (!process.env.ANTHROPIC_API_KEY) {
  console.log("Add ANTHROPIC_API_KEY to server/.env first.");
  process.exit(1);
}

const person = getPerson(process.argv[2] || "marcus");
if (!person) {
  console.log("Unknown person. Try: marcus or jamal");
  process.exit(1);
}

const name = agentName(person);
const call = {
  id: "text-" + Date.now(),
  person,
  instructions: buildInstructions(person),
  history: [],
  demo: true,
  hangUp() {
    call.ended = true;
  },
};

const rl = readline.createInterface({ input: stdin, output: stdout });
console.log(`\nText test with ${person.fullName}. You play ${person.firstName}. Type "quit" to stop.\n`);
console.log(`${name}: ${openingLine(person)}\n`);

while (!call.ended) {
  let said;
  try {
    said = (await rl.question(`${person.firstName}: `)).trim();
  } catch {
    break; // input closed
  }
  if (!said) continue;
  if (said.toLowerCase() === "quit") break;
  stdout.write(`\n${name}: `);
  await respond(call, said, (piece) => stdout.write(piece));
  stdout.write("\n\n");
}

console.log(call.ended ? `(${name} ended the call)` : "(stopped)");
rl.close();
