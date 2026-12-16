import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  about,
  amenities,
  blogs,
  faqs,
  founder,
  images,
  lifestyle,
  marquee,
  milestones,
  process,
  projects,
  site,
  stats,
  testimonials,
  values,
} from '@meda/shared';
import { gsap, intro, useGSAP, reducedMotion, ScrollTrigger } from '../lib/motion.js';
import { Icon } from '../lib/icons.jsx';
import { useEnquiry } from './Enquiry.jsx';
import EnquiryForm from './EnquiryForm.jsx';
import { Accordion, BlogCard, Btn, Eyebrow, Lightbox, ProjectCard, SectionHead, Split, WordRoll } from './ui.jsx';
import { Quote } from './Icons.jsx';
import { formatDate } from '../api.js';

const featured = projects[0];
export const pad = (n) => String(n).padStart(2, '0');

/* ------------------------------------------------------------------ Hero */
// Type-led hero on dark ink: the headline and actions on the left, and
// Meda's own renders as an expanding strip of panels on the right.
export function Hero() {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const panels = images.heroPanels;
  const { open } = useEnquiry();

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % panels.length), 5500);
    return () => clearTimeout(t);
  }, [i, paused, panels.length]);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap
        .timeline({ delay: intro.delay })
        .from('.hero__title .wi', { yPercent: 120, rotate: 4, duration: 1.5, ease: 'expo.out', stagger: 0.06 }, 0)
        .from('[data-hero-fade]', { y: 26, autoAlpha: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 0.5)
        .from('.hero__panel', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut', stagger: 0.1 }, 0.2);
      intro.delay = 0;

      gsap.to('.hero__panels', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: ref }
  );

  return (
    <section className="hero" ref={ref}>
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker" data-hero-fade>
            {site.name} <span /> Bengaluru
          </p>
          {/* "dreams" / "homes" roll in and out; the aria-label gives screen readers the full line */}
          <Split as="h1" intro className="hero__title" aria-label="We build your dreams.">
            We build your{' '}
            <em className="w">
              <span className="wi">
                <WordRoll words={['dreams', 'homes']} />
              </span>
            </em>
            .
          </Split>
          <p className="hero__lead" data-hero-fade>
            39 years of building homes that last: well planned, well located and delivered as promised.
          </p>
          <div className="hero__actions" data-hero-fade>
            <Btn to="/projects">Explore Projects</Btn>
            <Btn variant="ghost" icon={false} onClick={() => open({ title: 'Book a Site Visit', project: featured.name, subject: 'site-visit' })}>
              Book a Site Visit
            </Btn>
          </div>
        </div>

        <div className="hero__visual" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="hero__panels">
            {panels.map((p, k) => (
              <button
                key={p.src}
                type="button"
                className={`hero__panel ${k === i ? 'is-active' : ''}`}
                onClick={() => setI(k)}
                onFocus={() => setI(k)}
                aria-label={p.caption}
                aria-pressed={k === i}
              >
                <img src={p.src} alt="" />
                <span className="hero__panel-label">
                  <b>{pad(k + 1)}</b> {p.label}
                </span>
                <span className="hero__panel-caption">{p.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Marquee */
export function Marquee({ dark, words = marquee }) {
  const row = [...words, ...words];
  return (
    <div className={`marquee ${dark ? 'marquee--dark' : ''}`} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k}>
            {row.map((w, i) => (
              <span key={i}>
                {w}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- About intro */
export function AboutIntro() {
  return (
    <section className="section about-intro">
      <div className="container">
        <div className="about-intro__head">
          <div>
            <Eyebrow>About Meda</Eyebrow>
            <Split className="display">
              Delivering <em>excellence</em> in every home we build.
            </Split>
          </div>
          <div className="about-intro__copy" data-reveal>
            <p>{about.body}</p>
            <Btn to="/about" variant="dark">
              Our Story
            </Btn>
          </div>
        </div>

        <div className="about-intro__visual" data-clip>
          <img src={images.about} alt="A Meda residence" data-parallax="10" />
          <div className="about-intro__badge">
            <div>
              <strong data-count="39">39</strong>
              <sup>+</sup>
            </div>
            <span>Years of building trust</span>
          </div>
        </div>

        <div className="about-intro__pillars" data-stagger>
          {about.pillars.map((p, i) => (
            <div className="pillar" key={p.title}>
              <div className="pillar__top">
                <Icon name={p.icon} size={30} strokeWidth={1.2} />
                <span>{pad(i + 1)}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Stats */
export function StatsBand({ light, items = stats }) {
  return (
    <div className={`stats ${light ? 'stats--light' : ''}`} data-stagger>
      {items.map((s) => (
        <div className="stat" key={s.label}>
          <div className="stat__value">
            <span data-count={s.value}>{pad(s.value)}</span>
            <sup>{s.suffix}</sup>
          </div>
          <div className="stat__label">{s.label}</div>
          {s.text && <p className="stat__text">{s.text}</p>}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------- Signature (pin + expand) */
export function Signature() {
  const ref = useRef(null);
  const { open } = useEnquiry();

  useGSAP(
    () => {
      if (reducedMotion) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=160%', pin: true, scrub: 1 } })
          .fromTo('.signature__frame', { clipPath: 'inset(35% 30% 35% 30%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 })
          .fromTo('.signature__frame img', { scale: 1.06 }, { scale: 1, ease: 'none', duration: 1 }, 0)
          .to('.signature__ghost', { autoAlpha: 0, scale: 0.94, ease: 'none', duration: 0.3 }, 0)
          .from('.signature__content > *', { y: 70, autoAlpha: 0, stagger: 0.08, ease: 'power2.out', duration: 0.5 }, 0.6);
      });
    },
    { scope: ref }
  );

  return (
    <section className="signature" ref={ref}>
      <div className="signature__ghost" aria-hidden="true">
        <span className="display">Signature</span>
        <span className="display">
          <em>Living</em>
        </span>
      </div>
      <div className="signature__frame">
        <img src={images.signature} alt={featured.name} />
        <div className="signature__shade" />
      </div>
      <div className="container signature__content">
        <span className="eyebrow eyebrow--light">Signature Project · {featured.location}</span>
        <h2 className="display">{featured.name}</h2>
        <p>{featured.summary}</p>
        <div className="signature__configs">
          {featured.configurations.map((c) => (
            <div key={c.type}>
              <small>{c.type}</small>
              <strong>{c.size.replace(' onwards', '+').replace('Sq.Ft.', 'sq ft')}</strong>
              <span>{c.note}</span>
            </div>
          ))}
        </div>
        <div className="signature__actions">
          <Btn to={`/projects/${featured.slug}`}>Explore Project</Btn>
          <Btn variant="ghost" icon={false} onClick={() => open({ title: 'Download Brochure', project: featured.name, subject: 'brochure' })}>
            Download Brochure
          </Btn>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------- Projects (horizontal pin) */
export function ProjectsRail() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = ref.current.querySelector('.rail__track');
        const dist = () => track.scrollWidth - track.parentElement.clientWidth;
        gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => '+=' + dist(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set('.rail__progress i', { scaleX: self.progress }),
          },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section className="section rail section--dark" ref={ref}>
      <div className="container rail__head">
        <div>
          <Eyebrow light>Our Projects</Eyebrow>
          <Split className="display">
            Our signature <em>addresses</em>.
          </Split>
        </div>
        <div className="rail__aside" data-reveal>
          <p className="muted-light">
            Strategically located communities across Bengaluru and Andhra Pradesh, offering residents both convenience
            and a superior lifestyle.
          </p>
          <div className="rail__progress">
            <i />
          </div>
        </div>
      </div>
      <div className="rail__viewport">
        <div className="rail__track">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
          <Link to="/projects" className="pcard pcard--more" data-cursor="All">
            <span className="display">
              View all <em>projects</em>
            </span>
            <ArrowUpRight size={40} strokeWidth={1} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Values */
// Stacked cards: each card sticks a little lower than the one before it, and
// earlier cards shrink and darken as the next one slides over them.
const VALUE_TONES = ['paper', 'ink', 'gold'];

export function Values() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      const items = gsap.utils.toArray('.vstack__item', ref.current);
      items.forEach((item, i) => {
        const next = items[i + 1];
        if (!next) return;
        const st = { trigger: next, start: 'top bottom', end: 'top 25%', scrub: true };
        gsap.to(item.querySelector('.vcard'), { scale: 1 - (items.length - i) * 0.025, ease: 'none', scrollTrigger: st });
        gsap.to(item.querySelector('.vcard__veil'), { opacity: 1, ease: 'none', scrollTrigger: st });
      });
    },
    { scope: ref }
  );

  return (
    <section className="section values" ref={ref}>
      <div className="container">
        <SectionHead
          eyebrow="Why Meda"
          title={
            <>
              The promise behind <em>every</em> address.
            </>
          }
          text="Four decades of building have taught us that a home is measured in trust. These are the principles we never compromise on."
        />
        <div className="vstack">
          {values.map((v, i) => (
            <div className="vstack__item" style={{ '--i': i }} key={v.title}>
              <article className={`vcard vcard--${VALUE_TONES[i % VALUE_TONES.length]}`}>
                <div className="vcard__num">
                  <span>{pad(i + 1)}</span>
                  <small>/ {pad(values.length)}</small>
                </div>
                <div className="vcard__head">
                  <Icon name={v.icon} size={40} className="vcard__icon" />
                  <h3>{v.title}</h3>
                </div>
                <p className="vcard__text">{v.text}</p>
                <span className="vcard__veil" aria-hidden="true" />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Journey */
// A vertical journey: the gold rail fills as you scroll, and each chapter
// lights up (outlined year fills in) when it reaches the middle of the screen.
export function Timeline() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      ref.current.classList.add('journey--animated');
      gsap.utils.toArray('.jrow', ref.current).forEach((row) => {
        gsap.fromTo(
          row.querySelector('.jrow__fill'),
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: row, start: 'top 60%', end: 'bottom 60%', scrub: true } }
        );
        ScrollTrigger.create({
          trigger: row,
          start: 'top 62%',
          end: 'max',
          onToggle: (self) => row.classList.toggle('is-on', self.isActive),
        });
      });
    },
    { scope: ref }
  );

  return (
    <section className="section journey section--sand" ref={ref}>
      <div className="container journey__grid">
        <div className="journey__aside">
          <Eyebrow>Our Journey</Eyebrow>
          <Split className="display">
            Four decades of <em>building</em> trust.
          </Split>
          <p className="muted" data-reveal data-delay="0.15">
            From infrastructure that connects communities to homes that families grow in, a legacy shaped one project at a time.
          </p>
        </div>
        <ol className="journey__list">
          {milestones.map((m, i) => (
            <li className="jrow" key={m.year}>
              <span className="jrow__year">{m.year}</span>
              <span className="jrow__rail" aria-hidden="true">
                <span className="jrow__fill" />
                <span className="jrow__dot" />
              </span>
              <div className="jrow__body">
                <small>Chapter {pad(i + 1)}</small>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------- Lifestyle / amenities */
export function Lifestyle() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        gsap.utils.toArray('.life__item', ref.current).forEach((el, i) => {
          gsap.timeline({
            scrollTrigger: { trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) },
          });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section className="section section--dark life" ref={ref}>
      <div className="container">
        <SectionHead
          light
          eyebrow="Lifestyle & Amenities"
          title={
            <>
              Discover a lifestyle where <em>elegance</em> meets comfort.
            </>
          }
          text="Every Meda community is designed around the way you want to live: to unwind, to stay active, and to spend time with the people who matter."
        />
        <div className="life__grid">
          <div className="life__visual">
            <div className="life__frame">
              {lifestyle.map((l, i) => (
                <img key={l.title} src={l.image} alt={l.title} className={i === active ? 'is-active' : ''} loading="lazy" />
              ))}
              <span className="life__counter">
                {pad(active + 1)} / {pad(lifestyle.length)}
              </span>
            </div>
          </div>
          <div className="life__list">
            {lifestyle.map((l, i) => (
              <button
                key={l.title}
                className={`life__item ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="life__num">{pad(i + 1)}</span>
                <span className="life__copy">
                  <strong>{l.title}</strong>
                  <small>{l.text}</small>
                </span>
                <img className="life__thumb" src={l.image.replace('w=1400', 'w=600')} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
        <div className="chips" data-stagger="0.04">
          {amenities.map((a) => (
            <span className="chip" key={a.label}>
              <Icon name={a.icon} size={18} strokeWidth={1.5} /> {a.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Process */
// Six stages in one row on a faint blueprint grid; the stage line draws
// left to right when the row comes into view.
export function Process() {
  return (
    <section className="section process">
      <div className="container">
        <SectionHead
          eyebrow="How We Build"
          title={
            <>
              From blueprint to <em>your</em> front door.
            </>
          }
          text="A disciplined, transparent process refined over four decades, so you always know where your home stands."
        />
        <div className="psteps">
          <div className="psteps__track" aria-hidden="true">
            <i data-line />
          </div>
          <ol className="psteps__list" data-stagger="0.08">
            {process.map((s, i) => (
              <li className="pstep" key={s.title}>
                <span className="pstep__num">Stage {pad(i + 1)}</span>
                <span className="pstep__node" aria-hidden="true" />
                <Icon name={s.icon} size={30} className="pstep__icon" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Founder */
// A letter on paper: the founder's seal and name on the left, the first sentence
// of the message as a pull quote, the rest set in two columns, then a signature.
export function Founder() {
  const [, lead = founder.message, rest = ''] = founder.message.match(/^(.+?[.!?])\s+([\s\S]*)$/) || [];
  const monogram = founder.name
    .split(' ')
    .map((w) => w[0])
    .join('');

  return (
    <section className="section founder" id="founder">
      <div className="container">
        <article className="letter" data-reveal>
          <aside className="letter__from">
            <Eyebrow>From the Founder’s Desk</Eyebrow>
            <div className="letter__seal" aria-hidden="true">
              {/* Replace with the founder's photograph when available:
                  <img src="/images/founder.jpg" alt={founder.name} /> */}
              <span>{monogram}</span>
            </div>
            <strong className="letter__name">{founder.name}</strong>
            <span className="letter__role">{founder.role}, {site.name}</span>
          </aside>
          <div className="letter__body">
            <Quote className="letter__mark" aria-hidden="true" />
            <Split as="p" className="letter__lead">
              {lead}
            </Split>
            {rest && <p className="letter__text">{rest}</p>}
            <div className="letter__sign" data-reveal>
              <span className="signature-name">{founder.name}</span>
              <small>{founder.role}</small>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Gallery */
export function Gallery({ list = [...featured.gallery, ...lifestyle.slice(0, 3).map((l) => l.image)], title, text }) {
  const ref = useRef(null);
  const [lb, setLb] = useState(null);
  const imgs = list.slice(0, 9);
  const per = Math.ceil(imgs.length / 3);
  const cols = [imgs.slice(0, per), imgs.slice(per, per * 2), imgs.slice(per * 2)];

  useGSAP(
    () => {
      if (reducedMotion) return;
      const st = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.fromTo('.gal__col--0, .gal__col--2', { yPercent: 6 }, { yPercent: -10, ease: 'none', scrollTrigger: st });
      gsap.fromTo('.gal__col--1', { yPercent: -12 }, { yPercent: 8, ease: 'none', scrollTrigger: st });
    },
    { scope: ref }
  );

  return (
    <section className="section gallery" ref={ref}>
      <div className="container">
        <SectionHead
          eyebrow="Immersion & Craft"
          title={
            title || (
              <>
                Spaces you will <em>love</em> coming home to.
              </>
            )
          }
          text={text || 'A glimpse of the craftsmanship, light and detail that go into every Meda home.'}
        />
        <div className="gal">
          {cols.map((col, c) => (
            <div className={`gal__col gal__col--${c}`} key={c}>
              {col.map((src, k) => (
                <button key={src + k} className="gal__item" onClick={() => setLb(c * per + k)} data-cursor="Open">
                  <img src={src.replace(/w=\d+/, 'w=900')} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Lightbox images={imgs} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  );
}

/* ----------------------------------------------------------- Testimonials */
// A row of testimonial cards that the visitor moves with the arrows (no auto-scroll).
const initials = (name) =>
  name
    .split(/[\s&]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('');

function VoiceNote({ t, k }) {
  return (
    <figure className={`vnote ${k % 2 ? 'vnote--ink' : ''}`}>
      <blockquote>{t.quote}</blockquote>
      <figcaption>
        <span className="vnote__avatar">{initials(t.name)}</span>
        <span>
          <strong>{t.name}</strong>
          <small>{t.role}</small>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const others = testimonials;
  const trackRef = useRef(null);
  // Which cards are fully in view, so the counter and the progress bar can show it.
  const [view, setView] = useState({ first: 0, last: 0, start: true, end: false });

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const seen = [...el.children]
      .map((c, k) => ({ k, r: c.getBoundingClientRect() }))
      .filter(({ r }) => r.left >= box.left - 2 && r.right <= box.right + 2)
      .map(({ k }) => k);
    setView({
      first: seen.length ? seen[0] : 0,
      last: seen.length ? seen[seen.length - 1] : 0,
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, []);

  // Move by one card (card width + gap).
  const move = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('.vnote');
    if (!card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
    el.scrollBy({ left: dir * step, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section className="section voices">
      <div className="container">
        <div className="voices__head">
          <Eyebrow>Customers Speak</Eyebrow>
          <Split className="display">
            Homes that earn <em>lasting</em> trust.
          </Split>
        </div>

        {others.length > 0 && (
          <div className="voices__controls">
            <span className="voices__count" aria-live="polite">
              {view.first === view.last ? pad(view.first + 1) : `${pad(view.first + 1)}–${pad(view.last + 1)}`}
              <small> / {pad(others.length)}</small>
            </span>
            <div className="voices__progress" aria-hidden="true">
              <i
                style={{
                  left: `${(view.first / others.length) * 100}%`,
                  width: `${((view.last - view.first + 1) / others.length) * 100}%`,
                }}
              />
            </div>
            <div className="arrows">
              <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)} disabled={view.start}>
                <ArrowLeft size={18} strokeWidth={1.5} />
              </button>
              <button type="button" aria-label="Next testimonial" onClick={() => move(1)} disabled={view.end}>
                <ArrowRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
      </div>

      {others.length > 0 && (
        <div className="voices__track" ref={trackRef} onScroll={updateEdges}>
          {others.map((t, k) => (
            <VoiceNote t={t} k={k} key={t.name} />
          ))}
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------- FAQ */
// Three columns: questions on both sides, the FAQ title in the middle.
export function FaqSection({ items = faqs, title = 'FAQ' }) {
  const half = Math.ceil(items.length / 2);
  return (
    <section className="section faq">
      <div className="container">
        <div className="faq-board">
          <Accordion items={items.slice(0, half)} className="accordion--faq faq-board__left" defaultOpen={-1} />
          <div className="faq-board__center">
            <Split className="faq-board__title">{title}</Split>
            <p className="muted" data-reveal>
              Clear answers to common questions, so you can move forward with confidence.
            </p>
            <div data-reveal>
              <Btn to="/contact" variant="dark">
                Ask Us Anything
              </Btn>
            </div>
          </div>
          <Accordion items={items.slice(half)} className="accordion--faq faq-board__right" defaultOpen={-1} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Careers */
export function CareersCta() {
  return (
    <section className="careers-cta">
      <div className="careers-cta__bg">
        <img src={images.careers} alt="" data-parallax="14" />
      </div>
      <div className="container careers-cta__inner">
        <div>
          <Eyebrow light>Careers @ Meda Constructions</Eyebrow>
          <Split className="display">
            Build a <em>future</em> with us.
          </Split>
        </div>
        <div data-reveal>
          <p>
            Join our dynamic team and contribute to groundbreaking projects that shape communities and create lasting
            impact.
          </p>
          <Btn to="/careers">View Openings</Btn>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Blogs */
// Journal as a magazine index: heading on the left, a compact list of articles on the right.
export function RecentBlogs() {
  return (
    <section className="section journal">
      <div className="container journal__grid">
        <div className="journal__intro">
          <Eyebrow>Journal</Eyebrow>
          <Split className="display">
            Insights on homes <em>&</em> living.
          </Split>
          <p className="muted" data-reveal>
            Guides and ideas for buying, owning and living well in Bengaluru.
          </p>
          <div data-reveal>
            <Btn to="/blogs" variant="outline">
              View all articles
            </Btn>
          </div>
        </div>
        <ol className="journal__list" data-stagger="0.08">
          {blogs.slice(0, 4).map((b) => (
            <li key={b.slug}>
              <Link to={`/blogs/${b.slug}`} className="jitem" data-cursor="Read">
                <span className="jitem__img">
                  <img src={b.image} alt="" loading="lazy" />
                </span>
                <span className="jitem__body">
                  <small>
                    {b.category} · {formatDate(b.date)} · {b.readTime}
                  </small>
                  <strong>{b.title}</strong>
                </span>
                <span className="jitem__go" aria-hidden="true">
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Contact */
// Compact: heading and contact details share the left column, the form sits on the right.
export function ContactSection({ subject }) {
  const tel = (n) => `tel:${n.replace(/\s/g, '')}`;
  return (
    <section className="section section--dark contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Eyebrow light>Get in Touch</Eyebrow>
          <Split className="display">
            Let’s build your <em>dream home</em>.
          </Split>
          <p className="muted-light" data-reveal>
            From site visits to final handover, our team is here to guide you.
          </p>
          <dl className="contact__list" data-stagger="0.06">
            <div>
              <dt>
                <Phone size={16} strokeWidth={1.5} /> Call
              </dt>
              <dd>
                <a href={tel(site.phones.sales)}>{site.phones.sales}</a>
                <span>Sales</span>
              </dd>
            </div>
            <div>
              <dt>
                <Mail size={16} strokeWidth={1.5} /> Email
              </dt>
              <dd>
                <a href={`mailto:${site.emails.sales}`}>{site.emails.sales}</a>
                <span>Sales enquiries</span>
              </dd>
            </div>
            <div>
              <dt>
                <MapPin size={16} strokeWidth={1.5} /> Visit
              </dt>
              <dd>{site.address}</dd>
            </div>
            <div>
              <dt>
                <Clock size={16} strokeWidth={1.5} /> Hours
              </dt>
              <dd>{site.hours}</dd>
            </div>
          </dl>
        </div>
        <div className="form-card contact__form" data-reveal>
          <h3>Enquire now</h3>
          <EnquiryForm subject={subject} compact />
        </div>
      </div>
    </section>
  );
}
