import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CountryCard from '../components/CountryCard';
import { countries, regions } from '../data/countries';

export default function Countries() {
  const [params, setParams] = useSearchParams();
  const region = params.get('region') ?? 'all';
  const [q, setQ] = useState('');
  const list = countries.filter(c =>
    (region === 'all' || c.region === region) && c.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="container page">
      <h1>All countries</h1>
      <div className="filters">
        <input placeholder="Search a country" value={q} onChange={e => setQ(e.target.value)} />
        <div className="chips">
          {[{ id: 'all', title: 'All' }, ...regions].map(r => (
            <button key={r.id} className={`chip ${region === r.id ? 'active' : ''}`}
              onClick={() => setParams(r.id === 'all' ? {} : { region: r.id })}>{r.title}</button>
          ))}
        </div>
      </div>
      {list.length ? <div className="grid">{list.map(c => <CountryCard key={c.slug} c={c} />)}</div>
        : <p className="muted">No country matches “{q}”. Try another spelling or pick “All”.</p>}
    </section>
  );
}
