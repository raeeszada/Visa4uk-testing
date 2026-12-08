import { useState } from 'react';
import { Link } from 'react-router-dom';
import { countries, findCountry } from '../data/countries';

const visaFreeForBritish = ['schengen', 'malaysia', 'singapore', 'japan', 'turkey', 'uae', 'qatar', 'south-africa', 'thailand'];

export default function Eligibility() {
  const [passport, setPassport] = useState('british');
  const [slug, setSlug] = useState('');
  const [result, setResult] = useState('');

  const check = () => {
    const c = findCountry(slug);
    if (!c) return setResult('Choose a destination to check.');
    const free = passport === 'british' && (visaFreeForBritish.includes(c.slug) || visaFreeForBritish.includes(c.region));
    setResult(free
      ? `British passport holders can usually visit ${c.name} without a visa for short stays. Check entry rules before you travel.`
      : `You need a visa for ${c.name}. We can handle it for you from £${c.price}.`);
  };

  return (
    <section className="container page narrow">
      <h1>Eligibility check</h1>
      <div className="panel form">
        <label>Your passport
          <select value={passport} onChange={e => setPassport(e.target.value)}>
            <option value="british">British</option><option value="other">Other (UK resident)</option>
          </select>
        </label>
        <label>Destination
          <select value={slug} onChange={e => setSlug(e.target.value)}>
            <option value="">Choose a country</option>
            {countries.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <button className="btn btn-primary" onClick={check}>Check eligibility</button>
        {result && <p className="notice">{result} {slug && <Link to={`/countries/${slug}`}>See requirements</Link>}</p>}
      </div>
    </section>
  );
}
