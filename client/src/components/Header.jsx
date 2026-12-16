import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { projects, site } from '@meda/shared';
import Logo from './Logo.jsx';
import { lockScroll } from '../lib/motion.js';

const links = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/projects', 'Projects'],
  ['/careers', 'Careers'],
  ['/blogs', 'Blogs'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  // After a link in the Projects menu is clicked, keep the menu hidden until the mouse leaves it.
  const [dropShut, setDropShut] = useState(false);
  const shutDrop = () => {
    setDropShut(true);
    document.activeElement?.blur();
  };
  const bar = useRef(null);
  const location = useLocation();
  // Pages that open on a light background (no photo hero): the header starts on a
  // solid sand bar with dark text there.
  const onLight = ['/', '/blogs'].includes(location.pathname);
  const dark = (scrolled || onLight) && !open;

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > last);
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    lockScroll(open);
  }, [open]);

  return (
    <header
      className={`header ${scrolled ? 'header--solid' : ''} ${onLight && !scrolled ? 'header--filled' : ''} ${hidden && !open ? 'header--hidden' : ''} ${open ? 'header--open' : ''}`}
    >
      <div className="header__progress" ref={bar} />
      <div className="container header__inner">
        <Logo variant={dark ? 'color' : 'white'} />
        <nav className="nav" aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <div className={`nav__drop ${dropShut ? 'is-shut' : ''}`} onMouseLeave={() => setDropShut(false)}>
            <NavLink to="/projects">
              Projects <ChevronDown size={14} />
            </NavLink>
            <div className="nav__menu" onClick={(e) => e.target.closest('a') && shutDrop()}>
              <div className="nav__menu-col">
                <small>Our Projects</small>
                {projects
                  .filter((p) => p.category === 'Residential')
                  .map((p) => (
                    <Link key={p.slug} to={`/projects/${p.slug}`}>
                      {p.name} <em>{p.status}</em>
                    </Link>
                  ))}
              </div>
              <Link to={`/projects/${projects[0].slug}`} className="nav__feature">
                <img src={projects[0].image.replace('w=1600', 'w=600')} alt="" />
                <span>
                  <small>Now Selling</small>
                  {projects[0].name}
                </span>
              </Link>
            </div>
          </div>
          <NavLink to="/careers">Careers</NavLink>
          <NavLink to="/blogs">Blogs</NavLink>
        </nav>
        <Link to="/contact" className="btn btn--ghost header__cta" data-magnetic>
          <span className="btn__label">Contact</span> <ArrowUpRight size={16} strokeWidth={1.5} />
        </Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>

      <div className="mobile-nav" aria-hidden={!open}>
        <nav>
          {links.map(([to, label], i) => (
            <NavLink key={to} to={to} end={to === '/'} style={{ transitionDelay: `${0.15 + i * 0.05}s` }}>
              <span className="mobile-nav__num">0{i + 1}</span>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-nav__foot">
          <a href={`tel:${site.phones.sales.replace(/\s/g, '')}`}>{site.phones.sales}</a>
          <a href={`mailto:${site.emails.sales}`}>{site.emails.sales}</a>
        </div>
      </div>
    </header>
  );
}
