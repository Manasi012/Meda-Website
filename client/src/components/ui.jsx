import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, MapPin, Plus, X } from 'lucide-react';
import { formatDate } from '../api.js';
import { lockScroll } from '../lib/motion.js';

export const Eyebrow = ({ children, light, className = '' }) => (
  <span className={`eyebrow ${light ? 'eyebrow--light' : ''} ${className}`} data-reveal>
    {children}
  </span>
);

function splitNodes(children) {
  return React.Children.map(children, (child) => {
    if (typeof child === 'string') {
      return child.split(/(\s+)/).map((t, i) =>
        /^\s+$/.test(t) ? ' ' : t ? (
          <span className="w" key={i}>
            <span className="wi">{t}</span>
          </span>
        ) : null
      );
    }
    if (React.isValidElement(child) && child.props.children) {
      return React.cloneElement(child, undefined, splitNodes(child.props.children));
    }
    return child;
  });
}

/**
 * Rolls through words: the current word slides up and out, the next one rises in
 * from below. All words share one grid cell, so the width stays steady.
 * With reduced motion it just shows the first word.
 */
export function WordRoll({ words, every = 2800 }) {
  const [i, setI] = useState(0);
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (still || words.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), every);
    return () => clearInterval(t);
  }, [still, words.length, every]);

  const prev = (i - 1 + words.length) % words.length;
  return (
    <span className="roll" aria-hidden="true">
      {words.map((w, k) => (
        <span key={w} className={k === i ? 'is-in' : k === prev ? 'is-out' : ''}>
          {w}
        </span>
      ))}
    </span>
  );
}

/** Heading whose words rise out of a mask when scrolled into view (or on intro when `intro`). */
export function Split({ as: Tag = 'h2', children, className = '', delay, intro = false, ...rest }) {
  return (
    <Tag className={`split ${className}`} data-split={intro ? undefined : ''} data-delay={delay} {...rest}>
      {splitNodes(children)}
    </Tag>
  );
}

/** Paragraph whose words light up as you scroll through it. */
export function ScrubWords({ text, className = '', as: Tag = 'p' }) {
  return (
    <Tag className={`scrub ${className}`} data-scrub-words>
      {text.split(' ').map((w, i) => (
        <span className="sw" key={i}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}

export function Btn({ to, href, onClick, variant = 'gold', children, icon = true, className = '' }) {
  const cls = `btn btn--${variant} ${className}`;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {icon && <ArrowRight size={18} strokeWidth={1.5} />}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} data-magnetic>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} data-magnetic>
        {inner}
      </a>
    );
  return (
    <button type="button" className={cls} onClick={onClick} data-magnetic>
      {inner}
    </button>
  );
}

export function PageHero({ eyebrow, title, text, image, crumbs = [] }) {
  return (
    <section className="page-hero">
      <div className="page-hero__media">
        <img src={image} alt="" data-parallax="10" />
      </div>
      <div className="container page-hero__inner">
        <nav className="crumbs" data-reveal aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              {' / '}
              {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
            </span>
          ))}
        </nav>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <Split as="h1" className="display page-hero__title">
          {title}
        </Split>
        {text && (
          <p className="page-hero__text" data-reveal data-delay="0.3">
            {text}
          </p>
        )}
      </div>
      <div className="page-hero__scroll" aria-hidden="true">
        <i />
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, light, children, className = '' }) {
  return (
    <div className={`split-head ${className}`}>
      <div>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
        <Split className="display">{title}</Split>
      </div>
      <div>
        {text && (
          <p className={light ? 'muted-light' : 'muted'} data-reveal data-delay="0.15">
            {text}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

export function ProjectCard({ p, index }) {
  return (
    <Link to={`/projects/${p.slug}`} className="pcard" data-cursor="View">
      <div className="pcard__media">
        <img src={p.image} alt={p.name} loading="lazy" />
        <span className={`tag ${p.status === 'Ongoing' ? 'tag--gold' : ''}`}>{p.status}</span>
        {index != null && <span className="pcard__index">{String(index + 1).padStart(2, '0')}</span>}
      </div>
      <div className="pcard__body">
        <div className="pcard__meta">
          <span>{p.category}</span>
          <span>
            <MapPin size={13} strokeWidth={1.5} /> {p.location}
          </span>
        </div>
        <h3>{p.name}</h3>
        <p>{p.typology}</p>
        <div className="pcard__foot">
          <div>
            <small>{p.builtUp ? 'Built-up' : 'Area'}</small>
            <strong>{p.builtUp || p.area}</strong>
          </div>
          <div>
            <small>Price</small>
            <strong>{p.startingPrice}</strong>
          </div>
          <span className="pcard__go">
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function BlogCard({ b, large }) {
  return (
    <Link to={`/blogs/${b.slug}`} className={`bcard ${large ? 'bcard--large' : ''}`} data-cursor="Read">
      <div className="bcard__img">
        <img src={b.image} alt={b.title} loading="lazy" />
        {b.category && <span className="tag">{b.category}</span>}
      </div>
      <div className="bcard__meta">
        <span>{formatDate(b.date)}</span>
        <span>{b.readTime}</span>
      </div>
      <h3>{b.title}</h3>
      {large && <p className="muted">{b.excerpt}</p>}
      <span className="link-arrow">
        Read article <ArrowRight size={16} />
      </span>
    </Link>
  );
}

export function Accordion({ items, render, light, className = '', defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`accordion ${light ? 'accordion--light' : ''} ${className}`} data-stagger="0.06">
      {items.map((it, i) => (
        <div key={i} className={`acc ${open === i ? 'is-open' : ''}`}>
          <button className="acc__head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span className="acc__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="acc__q">{it.q || it.title}</span>
            <span className="acc__icon">
              <Plus size={20} strokeWidth={1.25} />
            </span>
          </button>
          <div className="acc__body">
            <div>{render ? render(it) : <p>{it.a}</p>}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Lightbox({ images, index, onClose, onIndex }) {
  useEffect(() => {
    if (index == null) return;
    lockScroll(true);
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', key);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', key);
    };
  }, [index, images.length, onClose, onIndex]);

  if (index == null) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true">
      <button className="lightbox__close" onClick={onClose} aria-label="Close">
        <X size={26} strokeWidth={1.25} />
      </button>
      <button className="lightbox__nav lightbox__nav--prev" onClick={() => onIndex((index - 1 + images.length) % images.length)} aria-label="Previous">
        <ChevronLeft size={30} strokeWidth={1} />
      </button>
      <img key={index} src={images[index].replace(/w=\d+/, 'w=2200')} alt="" />
      <button className="lightbox__nav lightbox__nav--next" onClick={() => onIndex((index + 1) % images.length)} aria-label="Next">
        <ChevronRight size={30} strokeWidth={1} />
      </button>
      <div className="lightbox__count">
        {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
      </div>
    </div>
  );
}
