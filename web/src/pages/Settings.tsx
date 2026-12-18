const sections = [
  ['schedule', 'Call schedule'],
  ['agent', 'The agent'],
  ['alerts', 'Alerts and on-call'],
  ['safety', 'Safety rules'],
  ['privacy', 'Privacy'],
  ['team', 'Team'],
  ['center', 'Center details'],
];

const safetyRules = [
  'Always says it is an AI assistant at the start of every call',
  'Always asks before calling anyone in a support circle',
  "Only reads back the person's own plan and never gives advice of its own",
  'Connects to 911 or 988 right away in danger situations',
  'Makes an extra call after every Watch or At risk result',
];

const team = [
  ['Sam Okafor', 'Counselor', 'Their own people'],
  ['Maya Chen', 'Counselor', 'Their own people'],
  ['Rita Alvarez', 'Clinical supervisor', 'Everyone'],
  ['Jo Kim', 'Front desk', 'Adds people, no clinical notes'],
];

function Lock() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5a4650" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', marginTop: 3 }}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function SectionHead({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h2 style={{ fontSize: 18 }}>{title}</h2>
      <p className="muted" style={{ marginTop: 6 }}>{sub}</p>
    </div>
  );
}

export function Settings() {
  return (
    <main className="page row">
      <div style={{ flex: '1 1 200px', maxWidth: 240 }} className="stack">
        <h1 style={{ fontSize: 22 }}>Settings</h1>
        <nav aria-label="Settings sections" className="settings-menu">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </div>

      <div className="main-col" style={{ gap: 20 }}>
        <section id="schedule" className="card" style={{ padding: 24, gap: 18 }}>
          <SectionHead title="Call schedule" sub="The standard for everyone at Harbor. Counselors can still adjust it for one person on their page." />
          <div className="grid">
            <label className="field">Week 1<select><option>Day 1, 3 and 5</option><option>Day 1 and 3</option><option>Every day</option></select></label>
            <label className="field">Weeks 2 to 8<select><option>Once a week</option><option>Twice a week</option><option>Every other week</option></select></label>
            <label className="field">After week 8<select><option>Every other week, up to a year</option><option>Once a month, up to a year</option><option>Stop after week 8</option></select></label>
          </div>
          <div className="grid">
            <label className="field">No calls before<select><option>9:00am</option><option>8:00am</option><option>10:00am</option></select></label>
            <label className="field">No calls after<select><option>9:00pm</option><option>8:00pm</option><option>10:00pm</option></select></label>
          </div>
          <p className="muted small">Based on research on phone follow-up after treatment: risk is highest in the first weeks, so calls come closest together then.</p>
          <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save schedule</button>
        </section>

        <section id="agent" className="card" style={{ padding: 24, gap: 18 }}>
          <SectionHead title="The agent" sub="How Kinward sounds on the phone." />
          <div className="grid">
            <label className="field">Agent name<input defaultValue="Ava" /></label>
            <label className="field">Voice<select><option>To be chosen</option><option>Warm, calm female voice</option><option>Warm, calm male voice</option></select></label>
          </div>
          <div className="stack" style={{ gap: 6 }}>
            <span style={{ fontWeight: 500 }}>Opening line</span>
            <div className="preview">"Hi, this is Ava, an AI assistant from Harbor Recovery Center. Am I speaking with Marcus?"</div>
          </div>
          <label className="check" style={{ fontWeight: 500 }}>
            <input type="checkbox" defaultChecked style={{ marginTop: 2, flex: 'none' }} />
            <span>Say the center's name on calls
              <span className="muted small" style={{ display: 'block', fontWeight: 400 }}>Only after the person confirms who they are. Never on voicemail.</span>
            </span>
          </label>
        </section>

        <section id="alerts" className="card" style={{ padding: 24, gap: 18 }}>
          <SectionHead title="Alerts and on-call" sub="Who hears about urgent calls, and how." />
          <div className="grid">
            <label className="field">On call tonight<select><option>Maya Chen</option><option>Sam Okafor</option><option>Rita Alvarez</option></select></label>
            <label className="field">At risk and Danger alerts<select><option>Dashboard and text message</option><option>Dashboard only</option></select></label>
          </div>
          <p className="muted small">After hours, the on-call counselor gets alerts for everyone, not only their own people.</p>
        </section>

        <section id="safety" className="card locked" style={{ padding: 24, gap: 18 }}>
          <SectionHead title="Safety rules" sub="These protect people and stay on for every call. They cannot be turned off." />
          <ul className="stack" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {safetyRules.map((r) => (
              <li key={r} style={{ display: 'flex', gap: 10, fontSize: 15, lineHeight: 1.5 }}><Lock />{r}</li>
            ))}
          </ul>
        </section>

        <section id="privacy" className="card" style={{ padding: 24, gap: 18 }}>
          <SectionHead title="Privacy" sub="What callers and staff can see and hear." />
          <div className="stack" style={{ gap: 6 }}>
            <span style={{ fontWeight: 500 }}>Voicemail message</span>
            <div className="preview">"Hi, this is Ava calling for Marcus. I'll try you again later."</div>
            <span className="muted small">No mention of recovery, treatment or the center.</span>
          </div>
          <div className="grid">
            <label className="field">Keep call transcripts for<select><option>90 days</option><option>30 days</option><option>1 year</option></select></label>
            <div className="stack" style={{ gap: 6 }}>
              <span style={{ fontWeight: 500 }}>Who can open transcripts</span>
              <span className="muted">The person's counselor and supervisors. Every view is logged.</span>
            </div>
          </div>
        </section>

        <section id="team" className="card" style={{ padding: 24, gap: 18 }}>
          <div className="between" style={{ alignItems: 'flex-start' }}>
            <SectionHead title="Team" sub="Staff and what they can see." />
            <button className="btn">Invite staff</button>
          </div>
          <div className="table-wrap" style={{ border: '1px solid var(--line)', borderRadius: 12 }}>
            <table className="t">
              <thead>
                <tr>
                  <th scope="col" style={{ width: '34%' }}>Name</th>
                  <th scope="col" style={{ width: '30%' }}>Role</th>
                  <th scope="col" style={{ width: '36%' }}>Sees</th>
                </tr>
              </thead>
              <tbody>
                {team.map(([n, r, s]) => (
                  <tr key={n}><th scope="row">{n}</th><td>{r}</td><td>{s}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="center" className="card" style={{ padding: 24, gap: 18 }}>
          <SectionHead title="Center details" sub="Used on calls and alerts." />
          <div className="grid">
            <label className="field">Center name<input defaultValue="Harbor Recovery Center" /></label>
            <label className="field">Main phone<input type="tel" defaultValue="(555) 010-2200" /></label>
            <label className="field">Time zone<select><option>Eastern Time (US)</option><option>Central Time (US)</option><option>Mountain Time (US)</option><option>Pacific Time (US)</option></select></label>
          </div>
          <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save details</button>
        </section>
      </div>
    </main>
  );
}
