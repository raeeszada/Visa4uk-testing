import { Link } from 'react-router-dom';
import { flag, readyBy, type Country } from '../data/countries';

export default function CountryCard({ c }: { c: Country }) {
  return (
    <Link to={`/countries/${c.slug}`} className={`card region-${c.region}`}>
      <div className="card-art">
        <span className="card-code">{c.code.toUpperCase()}</span>
        <img className="card-flag" src={flag(c.code, 160)} alt={`${c.name} flag`} loading="lazy" />
      </div>
      <div className="card-body">
        <h3>{c.name}</h3>
        <p className="muted">Ready by {readyBy(c.days)}</p>
        <p className="price">From <strong>£{c.price}</strong></p>
      </div>
    </Link>
  );
}
