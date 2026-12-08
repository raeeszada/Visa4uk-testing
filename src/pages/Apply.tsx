import type { FormEvent } from 'react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { countries } from '../data/countries';

export default function Apply() {
  const [params] = useSearchParams();
  const [ref, setRef] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Demo only: send the form to your backend here
    setRef(`V4UK-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  if (ref) return (
    <section className="container page narrow">
      <div className="panel success">
        <h1>Application submitted</h1>
        <p>Your reference number is <strong>{ref}</strong>. Use it on the Track page to follow your status.</p>
      </div>
    </section>
  );

  return (
    <section className="container page narrow">
      <h1>Start an application</h1>
      <form className="panel form" onSubmit={submit}>
        <label>Destination
          <select required defaultValue={params.get('country') ?? ''}>
            <option value="" disabled>Choose a country</option>
            {countries.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <div className="row">
          <label>Full name<input required placeholder="As on passport" /></label>
          <label>Email<input type="email" required /></label>
        </div>
        <div className="row">
          <label>Passport number<input required /></label>
          <label>Nationality<input required placeholder="e.g. British" /></label>
        </div>
        <div className="row">
          <label>UK postcode<input required placeholder="IG1 3DN" /></label>
          <label>Travel date<input type="date" required /></label>
        </div>
        <button className="btn btn-primary">Submit application</button>
      </form>
    </section>
  );
}
