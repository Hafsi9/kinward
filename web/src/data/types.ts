// The shapes of the data the dashboard shows.
// Everything here is made up for the demo. No real people.

export type Risk = 'steady' | 'watch' | 'atrisk' | 'danger' | 'new';

export type Program = 'residential' | 'outpatient';

export interface CheckIn {
  date: string; // e.g. "Thu, Dec 17"
  stage: string; // e.g. "Day 5"
  risk: Risk;
  summary: string;
  outcome: string;
}

export interface Supporter {
  name: string;
  relation: string; // sponsor, group peer, family...
  phone: string;
  consent: 'agreed' | 'waiting';
  note?: string; // e.g. "connected 1 time"
}

export interface Plan {
  warningSigns: string;
  hardTimes: string;
  whatHelps: string;
}

export type Voice = 'june' | 'theo';

// The AI's name depends on the voice the person chose.
export function agentName(voice?: Voice): string {
  return voice === 'theo' ? 'Theo' : 'June';
}

export interface Person {
  id: string;
  name: string;
  phone: string;
  voice?: Voice; // June (woman's voice) or Theo (man's voice)
  program: Program;
  programLabel: string; // shown in tables
  stage: string; // "Day 5", "Week 4", "Missed Tue group"
  dischargeDate?: string;
  callWindow: string;
  counselor: string;
  risk: Risk;
  lastCheckIn: string;
  plan: Plan;
  circle: Supporter[];
  checkIns: CheckIn[];
  nextCalls: { when: string; note: string }[];
  alert?: { text: string; action?: string; time?: string };
}

export interface TodayCall {
  personId: string;
  window: string;
  status: string;
  highlight?: boolean;
}
