import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../data/store';
import type { Person, Program, Supporter, Voice } from '../data/types';

const relations = ['Sponsor', 'Group peer', 'Family', 'Friend', 'Peer recovery coach'];

interface CircleRow { name: string; relation: string; phone: string }

export function AddPerson() {
  const { addPerson } = useStore();
  const navigate = useNavigate();
  const [program, setProgram] = useState<Program>('residential');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [circle, setCircle] = useState<CircleRow[]>([
    { name: '', relation: 'Sponsor', phone: '' },
    { name: '', relation: 'Group peer', phone: '' },
    { name: '', relation: 'Family', phone: '' },
  ]);

  const updateRow = (i: number, key: keyof CircleRow, value: string) =>
    setCircle((rows) => rows.map((r, j) => (j === i ? { ...r, [key]: value } : r)));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    const phone = String(f.get('phone') || '').trim();
    const filled = circle.filter((r) => r.name.trim() && r.phone.trim());
    if (!name || !phone) return setError('Add their name and phone number.');
    if (!consent) return setError('They need to agree to follow-up calls first.');
    if (filled.length < 2) return setError('Add at least 2 people to their support circle.');

    const supporters: Supporter[] = filled.map((r) => ({ ...r, consent: 'waiting' }));
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36);
    const person: Person = {
      id,
      name,
      phone,
      voice: (String(f.get('voice') || 'june') as Voice),
      program,
      programLabel: program === 'residential' ? 'Residential' : `Outpatient, ${f.get('sessions') || 'sessions'}`,
      stage: program === 'residential' ? 'Day 0' : 'Week 1',
      dischargeDate: String(f.get('discharge') || '') || undefined,
      callWindow: String(f.get('window')),
      counselor: String(f.get('counselor')),
      risk: 'new',
      lastCheckIn: 'Not called yet',
      plan: {
        warningSigns: String(f.get('warning') || ''),
        hardTimes: String(f.get('hard') || ''),
        whatHelps: String(f.get('helps') || ''),
      },
      circle: supporters,
      checkIns: [],
      nextCalls: [{ when: program === 'residential' ? 'Day 1' : 'After any missed session', note: 'Standard schedule' }],
    };
    addPerson(person);
    navigate(`/people/${id}`);
  }

  return (
    <main className="page" style={{ maxWidth: 880 }}>
      <Link to="/people" style={{ fontWeight: 500 }}>Back to People</Link>
      <h1 style={{ fontSize: 24, marginTop: 10 }}>Add a person</h1>
      <p className="muted" style={{ marginTop: 6, fontSize: 15 }}>Usually done at discharge or enrollment, with the person in the room.</p>

      <form onSubmit={onSubmit} className="stack" style={{ gap: 20, marginTop: 20 }}>
        <section className="card" style={{ padding: 24, gap: 18 }}>
          <h2 className="card-title">About them</h2>
          <div className="grid">
            <label className="field">Full name<input name="name" placeholder="First and last name" /></label>
            <label className="field">Phone number<input name="phone" type="tel" placeholder="(555) 000-0000" /><span className="muted small" style={{ fontWeight: 400 }}>Their own mobile number, not a shared or home line.</span></label>
            <label className="field">Voice for their calls
              <select name="voice"><option value="june">June (woman's voice)</option><option value="theo">Theo (man's voice)</option></select>
              <span className="muted small" style={{ fontWeight: 400 }}>Ask them which they prefer.</span>
            </label>
          </div>
          <fieldset style={{ border: 'none', margin: 0, padding: 0 }} className="stack">
            <legend style={{ fontWeight: 500, padding: 0, marginBottom: 10 }}>Program</legend>
            <label className="check"><input type="radio" name="program" checked={program === 'residential'} onChange={() => setProgram('residential')} />Residential, leaving care</label>
            <label className="check"><input type="radio" name="program" checked={program === 'outpatient'} onChange={() => setProgram('outpatient')} />Outpatient, attending sessions</label>
          </fieldset>
          <div className="grid">
            {program === 'residential' ? (
              <label className="field">Discharge date<input name="discharge" type="date" /></label>
            ) : (
              <label className="field">Session days<input name="sessions" placeholder="For example, Tue and Thu" /></label>
            )}
          </div>
        </section>

        <section className="card" style={{ padding: 24, gap: 18 }}>
          <h2 className="card-title">Calls</h2>
          <div className="grid">
            <label className="field">Best time to call
              <select name="window"><option>Evenings, 6 to 8pm</option><option>Mornings, 9 to 11am</option><option>Afternoons, 1 to 4pm</option></select>
            </label>
            <label className="field">Counselor for alerts
              <select name="counselor"><option>Sam Okafor</option><option>Maya Chen</option></select>
            </label>
          </div>
          <div className="card" style={{ padding: 16, gap: 12 }}>
            <div className="between">
              <div>
                <div style={{ fontWeight: 600 }}>Call schedule</div>
                <div className="muted small" style={{ marginTop: 2 }}>Standard, based on research on phone follow-up after treatment</div>
              </div>
              <button type="button" className="btn">Customize</button>
            </div>
            <div className="stack" style={{ gap: 6 }}>
              <div className="kv"><strong style={{ width: 110 }}>Week 1</strong><span>Day 1, 3 and 5, when risk is highest</span></div>
              <div className="kv"><strong style={{ width: 110 }}>Weeks 2 to 8</strong><span>Once a week</span></div>
              <div className="kv"><strong style={{ width: 110 }}>After that</strong><span>Every other week, up to a year</span></div>
              <div className="kv"><strong style={{ width: 110 }}>Outpatient</strong><span>Also after any missed session</span></div>
            </div>
            <p className="muted small" style={{ paddingTop: 10, borderTop: '1px solid var(--line)' }}>
              Always on: an extra call within 2 to 3 days after a Watch result, and the next day after At risk.
            </p>
          </div>
          <label className="check notice">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 2, flex: 'none' }} />
            They agreed to receive follow-up calls from Kinward's AI assistant, and understand a counselor sees a summary of each call. The AI will confirm it's them by asking their name before talking about anything private.
          </label>
        </section>

        <section className="card" style={{ padding: 24, gap: 18 }}>
          <div>
            <h2 className="card-title">Their plan</h2>
            <p className="muted" style={{ marginTop: 6 }}>Written together at discharge, in their own words. The AI walks through this plan with them during calls and never invents advice of its own.</p>
          </div>
          <label className="field">Warning signs<textarea name="warning" placeholder="For example: I skip meals and stay in my room" /></label>
          <label className="field">Hard situations coming up<textarea name="hard" placeholder="For example: paydays, my brother's visits" /></label>
          <label className="field">What helps me<textarea name="helps" placeholder="For example: go for a walk, call Jordan, the 7pm meeting" /></label>
        </section>

        <section className="card" style={{ padding: 24, gap: 18 }}>
          <div>
            <h2 className="card-title">Support circle</h2>
            <p className="muted" style={{ marginTop: 6 }}>2 to 4 people they trust. Each one gets a text asking them to agree before Kinward can call them.</p>
          </div>
          {circle.map((r, i) => (
            <div key={i} className="grid" style={{ padding: 16, border: '1px solid var(--line)', borderRadius: 12, background: '#faf8f9', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
              <label className="field">Name<input value={r.name} onChange={(e) => updateRow(i, 'name', e.target.value)} placeholder={i === 0 ? 'For example, Jordan' : 'Name'} /></label>
              <label className="field">Relationship
                <select value={r.relation} onChange={(e) => updateRow(i, 'relation', e.target.value)}>
                  {relations.map((x) => <option key={x}>{x}</option>)}
                </select>
              </label>
              <label className="field">Phone<input type="tel" value={r.phone} onChange={(e) => updateRow(i, 'phone', e.target.value)} placeholder="(555) 000-0000" /></label>
            </div>
          ))}
          {circle.length < 4 && (
            <button type="button" className="btn btn-dashed" style={{ alignSelf: 'flex-start' }}
              onClick={() => setCircle((c) => [...c, { name: '', relation: 'Friend', phone: '' }])}>
              + Add another person
            </button>
          )}
        </section>

        {error && <p role="alert" style={{ color: 'var(--risk)', fontWeight: 600 }}>{error}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'flex-end' }}>
          <Link className="btn" to="/people">Cancel</Link>
          <button type="submit" className="btn btn-primary">Save and send consent texts</button>
        </div>
      </form>
    </main>
  );
}
