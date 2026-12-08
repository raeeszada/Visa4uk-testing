import { Link, useParams } from 'react-router-dom';
import { documents, findCountry, flag, readyBy } from '../data/countries';
import NotFound from './NotFound';

export default function CountryDetail() {
  const c = findCountry(useParams().slug);
  if (!c) return <NotFound />;
  return (
    <section className="container page detail">
      <div className="detail-head">
        <img src={flag(c.code, 160)} alt={`${c.name} flag`} />
        <div><h1>{c.name} visa</h1><p className="muted">For UK residents · ready by {readyBy(c.days)}</p></div>
      </div>
      <div className="detail-grid">
        <div className="panel">
          <h2>Visa types</h2>
          <ul className="list">{c.types.map(t => <li key={t}>{t}</li>)}</ul>
          <h2>Documents you need</h2>
          <ul className="list">{documents.map(d => <li key={d}>{d}</li>)}</ul>
        </div>
        <aside className="panel price-box">
          <p className="muted">Service fee from</p>
          <p className="big-price">£{c.price}</p>
          <p className="muted">Processing about {c.days} days</p>
          <Link to={`/apply?country=${c.slug}`} className="btn btn-primary">Start application</Link>
        </aside>
      </div>
    </section>
  );
}
