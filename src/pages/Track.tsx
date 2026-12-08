import type { FormEvent } from 'react';
import { useState } from 'react';

const stages = ['Application received', 'Documents checked', 'Submitted to embassy', 'Decision', 'Visa sent'];

export default function Track() {
  const [ref, setRef] = useState('');
  const [step, setStep] = useState<number | null>(null);
  const [error, setError] = useState('');

  const track = (e: FormEvent) => {
    e.preventDefault();
    if (!/^V4UK-\d{6}$/i.test(ref.trim())) { setStep(null); return setError('Enter a reference like V4UK-123456.'); }
    setError('');
    // Demo only: replace with your API call
    setStep(Number(ref.slice(-1)) % stages.length);
  };

  return (
    <section className="container page narrow">
      <h1>Track your application</h1>
      <form className="panel form" onSubmit={track}>
        <label>Reference number<input value={ref} onChange={e => setRef(e.target.value)} placeholder="V4UK-123456" /></label>
        <button className="btn btn-primary">Track application</button>
        {error && <p className="error">{error}</p>}
      </form>
      {step !== null && (
        <ol className="timeline">
          {stages.map((s, i) => <li key={s} className={i <= step ? 'done' : ''}>{s}</li>)}
        </ol>
      )}
    </section>
  );
}
