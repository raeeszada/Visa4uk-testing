import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="container page detail-grid">
      <div>
        <h1>Contact us</h1>
        <div className="panel">
          <h3>London office</h3>
          <p className="muted">19A Courtland Avenue, Ilford, London IG1 3DN</p>
          <p><a href="tel:+447440724081">+44 7440 724081</a></p>
          <p className="muted">Mon–Sat, 9am–7pm</p>
        </div>
      </div>
      <form className="panel form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
        {sent ? <p className="notice">Message sent. We’ll reply within one working day.</p> : <>
          <label>Name<input required /></label>
          <label>Email<input type="email" required /></label>
          <label>Message<textarea rows={5} required /></label>
          <button className="btn btn-primary">Send message</button>
        </>}
      </form>
    </section>
  );
}
