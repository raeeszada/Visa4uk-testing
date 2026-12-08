import { Link } from 'react-router-dom';
import { countries, type Region } from '../data/countries';
import CountryCard from './CountryCard';

export default function CountrySection({ id, title, blurb }: { id: Region; title: string; blurb: string }) {
  const list = countries.filter(c => c.region === id);
  return (
    <section className="container section">
      <div className="section-head">
        <div><h2>{title}</h2><p className="muted">{blurb}</p></div>
        <Link to={`/countries?region=${id}`} className="see-all">See all {list.length}</Link>
      </div>
      <div className="grid">{list.slice(0, 4).map(c => <CountryCard key={c.slug} c={c} />)}</div>
    </section>
  );
}
