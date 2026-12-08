const faqs = [
  ['How long does processing take?', 'It depends on the country. Each card shows the date your visa should be ready if you apply today.'],
  ['Can I edit my application after submitting?', 'Yes, until it is sent to the embassy. Contact us with your reference number.'],
  ['What if my visa is refused?', 'We explain the reason and help you reapply. Embassy fees are non-refundable.'],
  ['Do British citizens need a visa?', 'Not for many countries. Use the eligibility check to see what applies to your passport.'],
];

export default function FAQ() {
  return (
    <section className="container section faq">
      <h2>Common questions</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p className="muted">{a}</p></details>)}
    </section>
  );
}
