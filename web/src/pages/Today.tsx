import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../data/store';
import { todayCalls } from '../data/people';
import { RiskTag } from '../components/RiskTag';

// The demo call steps. Later these will come from real Twilio events.
const steps = [
  { label: 'Ready to call', chip: 'Scheduled', quote: 'Day 5 check-in. Press Start to play the call.' },
  { label: 'Calling Marcus', chip: 'Ringing', quote: 'June: Hi, this is June, an AI assistant. Am I talking with Marcus?' },
  { label: 'Check-in in progress', chip: 'On call', quote: 'June: How have cravings been since you got home?\nMarcus: Honestly, pretty bad tonight. I am on my own.' },
  { label: 'At risk detected', chip: 'At risk', quote: 'June: Your plan lists a walk, calling Jordan, or the 7pm meeting. Which one feels doable tonight?\nStrong cravings, alone tonight, skipped Tuesday meeting. Sam alerted.' },
  { label: 'Marcus agreed to talk', chip: 'At risk', quote: 'June: Would it help to talk to Jordan right now?\nMarcus: Yeah, okay.' },
  { label: 'Calling Jordan (sponsor)', chip: 'Bridging', quote: 'June to Jordan: Marcus is having a hard day and asked to talk. Can I connect you?' },
  { label: 'Connected, June left the call', chip: 'Connected', quote: 'Marcus and Jordan are talking. Summary saved for Sam.' },
];

const otherCalls = [
  { name: 'Ana Lopes', sub: 'Day 3 · Check-in in progress', chip: 'On call' },
  { name: 'Priya Natarajan', sub: 'Day 1 · First call', chip: 'Ringing', ringing: true },
  { name: 'Jamal Brooks', sub: 'Outpatient · Check-in in progress', chip: 'On call' },
  { name: 'Rosa Vega', sub: 'Day 21 · Wrapping up', chip: 'On call' },
];

export function Today() {
  const { people, getPerson } = useStore();
  const [step, setStep] = useState(0);
  const [handled, setHandled] = useState<string[]>([]);
  const last = steps.length - 1;

  const alerts = people.filter((p) => p.alert && !handled.includes(p.id));
  const marcus = getPerson('marcus')!;

  return (
    <main className="page row">
      <div className="main-col">
        <section className="stack" aria-labelledby="alerts-h">
          <div className="between">
            <h1 id="alerts-h" style={{ fontSize: 22 }}>Needs attention</h1>
            <span className="muted">{alerts.length} people</span>
          </div>
          {alerts.length === 0 && <div className="card muted">All caught up.</div>}
          {alerts.map((p) => (
            <article key={p.id} className="card alert-card">
              <div className="alert-body">
                <div className="alert-head">
                  <RiskTag risk={p.risk} />
                  <strong style={{ fontSize: 16 }}>{p.name}</strong>
                  <span className="muted small">
                    {p.programLabel} · {p.stage}
                    {p.alert?.time ? ` · ${p.alert.time}` : ''}
                  </span>
                </div>
                <p>{p.alert!.text}</p>
                {p.alert!.action && <p className="action-text">{p.alert!.action}</p>}
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Link className="btn btn-primary" to={`/people/${p.id}`}>
                  I'll follow up
                </Link>
                <button className="btn" onClick={() => setHandled((h) => [...h, p.id])}>
                  Mark handled
                </button>
              </div>
            </article>
          ))}
        </section>

        <section className="card" style={{ padding: 0, overflow: 'hidden', gap: 0 }} aria-labelledby="today-h">
          <div className="between" style={{ padding: '18px 20px' }}>
            <h2 id="today-h" className="card-title">Today's calls</h2>
            <button className="btn">Mark a missed session</button>
          </div>
          <div className="table-wrap">
            <table className="t">
              <thead>
                <tr>
                  <th scope="col" style={{ width: '24%' }}>Person</th>
                  <th scope="col" style={{ width: '22%' }}>Program</th>
                  <th scope="col" style={{ width: '16%' }}>Window</th>
                  <th scope="col" style={{ width: '22%' }}>Status</th>
                  <th scope="col" style={{ width: '16%' }}>Risk</th>
                </tr>
              </thead>
              <tbody>
                {todayCalls.map((c) => {
                  const p = getPerson(c.personId)!;
                  return (
                    <tr key={c.personId}>
                      <th scope="row">
                        <Link className="name" to={`/people/${p.id}`}>{p.name}</Link>
                      </th>
                      <td>{p.programLabel}, {p.stage}</td>
                      <td>{c.window}</td>
                      <td className={c.highlight ? 'action-text' : ''}>{c.status}</td>
                      <td><RiskTag risk={p.risk} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <aside className="side-col">
        <section className="live" aria-labelledby="live-h">
          <div className="between">
            <h2 id="live-h" style={{ fontSize: 18 }}>Live calls ({otherCalls.length + 1})</h2>
            <span className="live-muted">Most urgent first</span>
          </div>

          <div className="live-call">
            <div className="between">
              <div>
                <div style={{ fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="pulse" aria-hidden="true" />
                  Marcus Reid
                </div>
                <div className="live-muted">Day 5 check-in · June (AI assistant)</div>
              </div>
              <span className="live-chip">{steps[step].chip}</span>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.label} className={i < step ? 'done' : i === step ? 'current' : ''}>
                  <span className="dot" aria-hidden="true" />
                  {s.label}
                </li>
              ))}
            </ol>
            <div className="quote" aria-live="polite">{steps[step].quote}</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn btn-live" onClick={() => setStep((s) => Math.min(s + 1, last))} disabled={step === last}>
                {step === 0 ? 'Start demo call' : step === last ? 'Call complete' : 'Next step'}
              </button>
              <button className="btn btn-ghost" onClick={() => setStep(0)}>Reset</button>
            </div>
          </div>

          <div className="other-calls">
            {otherCalls.map((c) => (
              <button key={c.name} className="other-call" aria-expanded="false">
                <span>
                  <span style={{ display: 'block', fontWeight: 600 }}>{c.name}</span>
                  <span className="live-muted">{c.sub}</span>
                </span>
                <span className="live-chip">
                  {c.ringing && (
                    <span className="ring" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e3cfd7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                      </svg>
                    </span>
                  )}
                  {c.chip}
                </span>
              </button>
            ))}
          </div>
          <span className="live-muted" style={{ fontSize: 12 }}>Scroll for more calls</span>
        </section>

        <section className="card" aria-labelledby="person-h">
          <div>
            <div className="section-label" style={{ color: 'var(--mauve)' }}>On this call</div>
            <h2 id="person-h" style={{ fontSize: 18, marginTop: 6 }}>{marcus.name}</h2>
            <div className="muted small" style={{ marginTop: 4 }}>
              Left residential care {marcus.dischargeDate} · Calls {marcus.callWindow.toLowerCase()}
            </div>
            <div className="small" style={{ marginTop: 8, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span>Next call: <strong>tomorrow</strong>, extra after At risk</span>
              <Link to="/people/marcus" style={{ fontWeight: 600 }}>Edit schedule</Link>
            </div>
          </div>
          <div className="stack" style={{ gap: 10 }}>
            <h3 className="section-label">Check-ins</h3>
            {[...marcus.checkIns].reverse().map((c) => (
              <div key={c.date} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span className="muted small" style={{ width: 48 }}>{c.stage}</span>
                <RiskTag risk={c.risk} />
              </div>
            ))}
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <h3 className="section-label">His plan</h3>
            <div className="kv small"><span>Warning signs</span><span>{marcus.plan.warningSigns}</span></div>
            <div className="kv small"><span>Hard times</span><span>{marcus.plan.hardTimes}</span></div>
            <div className="kv small"><span>What helps</span><span>{marcus.plan.whatHelps}</span></div>
          </div>
          <div className="stack" style={{ gap: 10 }}>
            <h3 className="section-label">Support circle</h3>
            {marcus.circle.map((s) => (
              <div key={s.name} className="between">
                <span><strong>{s.name}</strong> · {s.relation.toLowerCase()}</span>
                <span className={s.note ? 'action-text' : 'muted'}>{s.note ?? 'Next in line'}</span>
              </div>
            ))}
          </div>
          <div className="between" style={{ paddingTop: 14, borderTop: '1px solid var(--line)' }}>
            <span className="muted small">Summaries shown. Transcripts are private.</span>
            <Link to="/people/marcus" style={{ fontWeight: 600 }}>Open full page</Link>
          </div>
        </section>
      </aside>
    </main>
  );
}
