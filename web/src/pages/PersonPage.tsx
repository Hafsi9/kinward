import { Link, useParams } from 'react-router-dom';
import { useStore } from '../data/store';
import { RiskTag } from '../components/RiskTag';
import { agentName } from '../data/types';

const initials = (name: string) =>
  name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

const maskPhone = (phone: string) => phone.replace(/\d{3}-(\d{4})$/, '•••-$1');

export function PersonPage() {
  const { id } = useParams();
  const { getPerson } = useStore();
  const p = id ? getPerson(id) : undefined;

  if (!p) {
    return (
      <main className="page">
        <p>We couldn't find this person.</p>
        <Link to="/people">Back to People</Link>
      </main>
    );
  }

  const trend = [...p.checkIns].reverse();

  return (
    <main className="page stack" style={{ gap: 20 }}>
      <nav aria-label="Breadcrumb">
        <Link to="/people">People</Link> <span className="muted">/ {p.name}</span>
      </nav>

      <section className="card between" style={{ flexDirection: 'row', padding: 24, gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span className="avatar" style={{ width: 56, height: 56, fontSize: 20, fontWeight: 700 }}>{initials(p.name)}</span>
          <div className="stack" style={{ gap: 6 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <h1 style={{ fontSize: 24 }}>{p.name}</h1>
              <RiskTag risk={p.risk} />
            </div>
            <div className="muted">
              {p.programLabel}
              {p.dischargeDate ? ` · Left care ${p.dischargeDate}` : ''} · {p.stage} · Counselor {p.counselor} · {maskPhone(p.phone)}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button className="btn">Edit details</button>
          <button className="btn">Edit schedule</button>
          <button className="btn btn-primary">Call now</button>
        </div>
      </section>

      <div className="row" style={{ gap: 20 }}>
        <section className="card main-col" style={{ gap: 14 }}>
          <div className="between">
            <h2 className="card-title">Check-ins</h2>
            <span className="muted small">Newest first</span>
          </div>
          {trend.length > 1 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, padding: '12px 14px', borderRadius: 10, background: '#faf8f9' }} className="muted small">
              Trend:
              {trend.map((c, i) => (
                <span key={c.date} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  {i > 0 && <span aria-hidden="true">→</span>}
                  <RiskTag risk={c.risk} />
                </span>
              ))}
            </div>
          )}
          {p.checkIns.length === 0 ? (
            <p className="muted">No check-ins yet. The first call follows the standard schedule.</p>
          ) : (
            <ol className="timeline">
              {p.checkIns.map((c) => (
                <li key={c.date}>
                  <span className="tl-dot" aria-hidden="true" />
                  <div className="stack" style={{ gap: 8, flex: 1 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                      <strong style={{ fontSize: 15 }}>{c.date} · {c.stage}</strong>
                      <RiskTag risk={c.risk} />
                    </div>
                    <p>{c.summary}</p>
                    <p className="action-text">{c.outcome}</p>
                    <a href="#" className="small" style={{ fontWeight: 600 }}>Open transcript</a>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>

        <aside className="side-col" style={{ gap: 20 }}>
          <section className="card">
            <div className="between"><h2 className="card-title">Next calls</h2><a href="#" className="small" style={{ fontWeight: 600 }}>Edit schedule</a></div>
            {p.nextCalls.map((n) => (
              <div key={n.when} className="kv"><span>{n.when}</span><span>{n.note}</span></div>
            ))}
            <p className="muted small">Schedule: Standard. Extra calls after Watch and At risk are always on.</p>
          </section>

          <section className="card">
            <div className="between"><h2 className="card-title">Their plan</h2><a href="#" className="small" style={{ fontWeight: 600 }}>Edit plan</a></div>
            <div className="kv"><span>Warning signs</span><span>{p.plan.warningSigns || 'Not added yet'}</span></div>
            <div className="kv"><span>Hard times</span><span>{p.plan.hardTimes || 'Not added yet'}</span></div>
            <div className="kv"><span>What helps</span><span>{p.plan.whatHelps || 'Not added yet'}</span></div>
            <p className="muted small">Written with their counselor. {agentName(p.voice)} walks through it with them and never adds advice of their own.</p>
          </section>

          <section className="card">
            <div className="between"><h2 className="card-title">Support circle</h2><a href="#" className="small" style={{ fontWeight: 600 }}>Edit</a></div>
            {p.circle.map((s) => (
              <div key={s.name + s.phone} className="between">
                <span><strong>{s.name}</strong> · {s.relation.toLowerCase()}</span>
                <span style={{ fontWeight: 500, color: s.consent === 'agreed' ? 'var(--steady)' : 'var(--watch)' }}>
                  {s.consent === 'agreed' ? `Agreed${s.note ? ` · ${s.note.toLowerCase()}` : ''}` : 'Waiting for reply'}
                </span>
              </div>
            ))}
          </section>

          <section className="card">
            <h2 className="card-title">Consent and privacy</h2>
            <div className="kv"><span>Calls</span><span>Agreed{p.dischargeDate ? ` ${p.dischargeDate}` : ''}, knows {agentName(p.voice)} is an AI</span></div>
            <div className="kv"><span>Voice</span><span>{agentName(p.voice)} ({p.voice === 'theo' ? "man's" : "woman's"} voice)</span></div>
            <div className="kv"><span>Voicemail</span><span>No mention of recovery or the center</span></div>
            <div className="kv"><span>Transcripts</span><span>Counselor and supervisor only. Every view is logged.</span></div>
          </section>
        </aside>
      </div>
    </main>
  );
}
