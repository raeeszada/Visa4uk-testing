import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Menu, Moon, Plane, Sun } from './Icons';

const links = [
  ['/', 'Visa'], ['/countries', 'Countries'], ['/services', 'Services'],
  ['/eligibility', 'Eligibility'], ['/track', 'Track'], ['/contact', 'Contact'],
] as const;

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <Link to="/" className="logo"><Plane size={24} /> Visa4 <span>UK</span></Link>
      <nav className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button className="theme-btn" onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
          <span className={`theme-knob ${theme}`}>{theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}</span>
        </button>
        <Link to="/apply" className="btn btn-primary">Apply now</Link>
        <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(o => !o)}><Menu /></button>
      </div>
    </header>
  );
}
