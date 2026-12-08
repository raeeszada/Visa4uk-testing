import { Card, Doc, Globe, Send } from './Icons';

const steps = [
  { Icon: Globe, t: 'Pick a destination', d: 'See visa types, fees and the documents you need.' },
  { Icon: Doc, t: 'Fill in the form', d: 'Enter your passport, UK residence and travel details.' },
  { Icon: Card, t: 'Pay and submit', d: 'Pay in pounds and get a reference number straight away.' },
  { Icon: Send, t: 'Track and receive', d: 'Follow your status and get your visa by email.' },
];

export default function HowItWorks() {
  return (
    <section className="how">
      <div className="container">
        <h2>How it works</h2>
        <ol className="steps">
          {steps.map(({ Icon, t, d }) => (
            <li key={t}><span className="step-icon"><Icon size={24} /></span><h3>{t}</h3><p className="muted">{d}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
