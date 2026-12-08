import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><div className="footer-logo">Visa4 <span>UK</span></div><p>Apply for your visa online and track every step.</p></div>
        <div>
          <h4>London office</h4>
          <p>19A Courtland Avenue, Ilford, London IG1 3DN</p>
          <a href="tel:+447440724081">+44 7440 724081</a>
        </div>
        <div>
          <h4>Quick links</h4>
          <Link to="/countries">All countries</Link><Link to="/eligibility">Eligibility check</Link>
          <Link to="/apply">Start an application</Link><Link to="/track">Track application</Link>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Visa4 UK</p>
    </footer>
  );
}
