import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { countries, flag } from '../data/countries';

const rotating = ['france', 'uae', 'turkey', 'usa', 'japan', 'canada'];

export default function Hero() {
  const nav = useNavigate();
  const [slug, setSlug] = useState('');
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slug || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI(n => (n + 1) % rotating.length), 2400);
    return () => clearInterval(t);
  }, [slug]);
  const shown = countries.find(c => c.slug === (slug || rotating[i]))!;

  return (
    <section className="hero">
      <div className="stamp" aria-hidden="true"><span>APPROVED</span><small>LONDON · UK</small></div>
      <h1>
        Your visa for
        <span className="hero-country" key={shown.slug}>
          <img src={flag(shown.code, 160)} alt="" /> {shown.name}
        </span>
        sorted from the UK.
      </h1>
      <p className="lead">Apply online, upload your documents once and track every step.</p>
      <form className="search" onSubmit={e => { e.preventDefault(); if (slug) nav(`/countries/${slug}`); }}>
        <select value={slug} onChange={e => setSlug(e.target.value)} aria-label="Destination">
          <option value="">Where are you going?</option>
          {countries.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <button className="btn btn-primary" disabled={!slug}>Check requirements</button>
      </form>
      <ul className="ticks">
        <li>{countries.length}+ destinations</li><li>Online tracking</li><li>London-based support</li>
      </ul>
    </section>
  );
}
