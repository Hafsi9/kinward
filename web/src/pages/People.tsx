import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../data/store';
import { currentUser } from '../data/people';
import { RiskTag } from '../components/RiskTag';
import type { Person } from '../data/types';

type Filter = 'all' | 'atrisk' | 'watch' | 'residential' | 'outpatient';

const filterTest: Record<Filter, (p: Person) => boolean> = {
  all: () => true,
  atrisk: (p) => p.risk === 'atrisk' || p.risk === 'danger',
  watch: (p) => p.risk === 'watch',
  residential: (p) => p.program === 'residential',
  outpatient: (p) => p.program === 'outpatient',
};

export function People() {
  const { people } = useStore();
  const [scope, setScope] = useState<'mine' | 'everyone'>('everyone');
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const inScope = people.filter((p) => scope === 'everyone' || p.counselor === currentUser.name);
  const q = query.trim().toLowerCase();
  const shown = inScope
    .filter(filterTest[filter])
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.phone.includes(q));

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'atrisk', label: 'At risk' },
    { id: 'watch', label: 'Watch' },
    { id: 'residential', label: 'Residential' },
    { id: 'outpatient', label: 'Outpatient' },
  ];
  const mineCount = people.filter((p) => p.counselor === currentUser.name).length;

  return (
    <main className="page stack" style={{ gap: 20 }}>
      <div className="between">
        <div>
          <h1 style={{ fontSize: 22 }}>People</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            {scope === 'everyone'
              ? 'Everyone enrolled in follow-up calls. Supervisor view: all counselors.'
              : `People assigned to ${currentUser.name}.`}
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
          <div className="segment" role="group" aria-label="Whose people to show">
            <button aria-pressed={scope === 'mine'} onClick={() => setScope('mine')}>My people {mineCount}</button>
            <button aria-pressed={scope === 'everyone'} onClick={() => setScope('everyone')}>Everyone {people.length}</button>
          </div>
          <Link className="btn btn-primary" to="/people/new">+ Add person</Link>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 12 }}>
        <label className="field" style={{ flex: '1 1 280px', maxWidth: 420 }}>
          <span className="muted small">Search people</span>
          <input type="search" placeholder="Name or phone number" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div role="group" aria-label="Filters" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {filters.map((f) => (
            <button key={f.id} className="btn pill" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label} {inScope.filter(filterTest[f.id]).length}
            </button>
          ))}
        </div>
      </div>

      <section className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table className="t">
            <thead>
              <tr>
                <th scope="col" style={{ width: '20%' }}>Name</th>
                <th scope="col" style={{ width: '20%' }}>Program</th>
                <th scope="col" style={{ width: '15%' }}>Stage</th>
                <th scope="col" style={{ width: '16%' }}>Last check-in</th>
                <th scope="col" style={{ width: '13%' }}>Risk</th>
                <th scope="col" style={{ width: '16%' }}>Counselor</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((p) => (
                <tr key={p.id}>
                  <th scope="row"><Link className="name" to={`/people/${p.id}`}>{p.name}</Link></th>
                  <td>{p.programLabel}</td>
                  <td>{p.stage}</td>
                  <td>{p.lastCheckIn}</td>
                  <td><RiskTag risk={p.risk} /></td>
                  <td>{p.counselor}</td>
                </tr>
              ))}
              {shown.length === 0 && (
                <tr>
                  <td colSpan={6} className="muted">No one matches this search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
