import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <section className="container page narrow">
      <h1>Page not found</h1>
      <p className="muted">This page doesn’t exist. Pick a destination to start again.</p>
      <Link to="/countries" className="btn btn-primary">Browse countries</Link>
    </section>
  );
}
