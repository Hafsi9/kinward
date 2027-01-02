// Loads the made-up demo people and builds the agent's instructions for one call.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../data/people.json", import.meta.url), "utf8"));
const template = readFileSync(new URL("./instructions.md", import.meta.url), "utf8");

export function getPerson(id) {
  return data.people.find((p) => p.id === id);
}

export function agentName(person) {
  return person.voice === "theo" ? "Theo" : "June";
}

export function openingLine(person) {
  return `Hi, this is ${agentName(person)}, an AI assistant. Am I talking with ${person.firstName}?`;
}

// Fills every {{placeholder}} in instructions.md with this person's details.
export function buildInstructions(person) {
  const circle = person.circle.map((s, i) => `${i + 1}. ${s.name} (${s.relation})`).join(", ");
  const values = {
    agent_name: agentName(person),
    clinic_name: data.clinicName,
    opening_line: openingLine(person),
    first_name: person.firstName,
    full_name: person.fullName,
    self_description: person.selfDescription,
    program: person.program,
    days_since: person.daysSince,
    call_reason: person.callReason,
    recent_notes: person.recentNotes.join(" "),
    plan_warning_signs: person.plan.warningSigns,
    plan_steps: person.plan.steps,
    plan_meetings: person.plan.meetings,
    support_circle: circle,
    first_supporter_name: person.circle[0]?.name ?? "someone from their circle",
    counselor_name: person.counselor,
    next_call_day: person.nextCallDay,
  };
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key] ?? match);
}
