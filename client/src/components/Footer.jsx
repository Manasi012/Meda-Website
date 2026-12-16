import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { site, footerLinks } from '@meda/shared';
import Logo from './Logo.jsx';
import { Facebook, Instagram, Linkedin, Youtube } from './Icons.jsx';
import { scrollToTarget } from '../lib/motion.js';
import { useEnquiry } from './Enquiry.jsx';

const Col = ({ title, links }) => (
  <div className="footer__col">
    <h4>{title}</h4>
    {links.map((l) => (
      <Link key={l.label} to={l.to}>
        {l.label}
      </Link>
    ))}
  </div>
);

export default function Footer() {
  const { open } = useEnquiry();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__head">
          <div className="footer__meda" aria-hidden="true">
            MEDA
          </div>
          <div className="footer__pitch">
            <p>{site.brandLine}.</p>
            <button type="button" className="btn btn--gold" onClick={() => open()} data-cursor="Enquire">
              <span className="btn__label">Enquire Now</span>
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>{site.tagline}</p>
            <div className="footer__social">
              <a href={site.social.facebook} aria-label="Facebook"><Facebook /></a>
              <a href={site.social.instagram} aria-label="Instagram"><Instagram /></a>
              <a href={site.social.linkedin} aria-label="LinkedIn"><Linkedin /></a>
              <a href={site.social.youtube} aria-label="YouTube"><Youtube /></a>
            </div>
          </div>
          <Col title="Quick Links" links={footerLinks.quick} />
          <Col title="Explore" links={footerLinks.explore} />
          <Col title="Projects" links={footerLinks.projects} />
          <Col title="Investors" links={footerLinks.investors} />
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Meda Constructions. All rights reserved.</span>
          <span>Official Website of Meda Projects and Meda Constructions</span>
          <span className="footer__credit">
            Powered by{' '}
            <a href="https://www.propstory.com" target="_blank" rel="noopener noreferrer">
              PropStory
            </a>
          </span>
          <button className="footer__top-btn" onClick={() => scrollToTarget(0, { offset: 0 })}>
            Back to top <ArrowUp size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
