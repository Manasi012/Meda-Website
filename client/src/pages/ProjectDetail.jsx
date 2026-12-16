import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Clock, Download, Lock, MapPin, Play, Car } from 'lucide-react';
import { amenities, faqs, projects } from '@meda/shared';
import { usePageAnimations, scrollToTarget, gsap, useGSAP, reducedMotion } from '../lib/motion.js';
import { Icon } from '../lib/icons.jsx';
import { Accordion, Btn, Eyebrow, Lightbox, ProjectCard, Split } from '../components/ui.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { pad } from '../components/sections.jsx';
import NotFound from './NotFound.jsx';

const sections = [
  ['overview', 'Overview'],
  ['pricing', 'Price List'],
  ['amenities', 'Amenities'],
  ['location', 'Location'],
  ['plans', 'Plans'],
  ['gallery', 'Gallery'],
  ['visit', 'Site Visit'],
];

function Tabs({ items, active, onChange, light }) {
  return (
    <div className={`utabs ${light ? 'utabs--light' : ''}`} role="tablist">
      {items.map((t, i) => (
        <button key={t} role="tab" aria-selected={active === i} className={active === i ? 'is-active' : ''} onClick={() => onChange(i)}>
          {t}
        </button>
      ))}
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  const ref = useRef(null);
  const { open } = useEnquiry();
  const [lb, setLb] = useState(null);
  const [zone, setZone] = useState(0);
  const [locTab, setLocTab] = useState(0);
  const [planTab, setPlanTab] = useState(0);
  const [current, setCurrent] = useState('overview');
  usePageAnimations(ref, [slug]);

  useGSAP(
    () => {
      if (!p || reducedMotion) return;
      gsap.to('.pd-hero__media', {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: { trigger: '.pd-hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      sections.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el)
          gsap.timeline({
            scrollTrigger: { trigger: el, start: 'top 40%', end: 'bottom 40%', onToggle: (s) => s.isActive && setCurrent(id) },
          });
      });
    },
    { scope: ref, dependencies: [slug], revertOnUpdate: true }
  );

  useEffect(() => {
    setZone(0);
    setLocTab(0);
    setPlanTab(0);
  }, [slug]);

  if (!p) return <NotFound />;

  const gallery = p.gallery?.length ? p.gallery : [p.image];
  const zones = p.amenityZones || [{ zone: 'Amenities', items: amenities }];
  const locTabs = ['Location Map', 'Distances', ...(p.metro ? ['Metro Connectivity'] : [])];
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  const ask = (title, subject = 'project') => open({ title, project: p.name, subject });

  return (
    <div ref={ref}>
      {/* Hero */}
      <section className="pd-hero">
        <div className="pd-hero__media">
          <img src={p.hero || p.image} alt={p.name} />
        </div>
        <div className="pd-hero__shade" />
        <div className="container pd-hero__inner">
          <nav className="crumbs" data-reveal aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / {p.name}
          </nav>
          <div className="pd-hero__title">
            <span className={`tag ${p.status === 'Completed' ? 'tag--dark' : 'tag--gold'}`} data-reveal>
              {p.status} Project
            </span>
            <Split as="h1" className="display">
              {p.name}
            </Split>
            <p className="pd-hero__loc" data-reveal>
              <MapPin size={16} strokeWidth={1.5} /> {p.address || p.location}
            </p>
            {p.offer && (
              <p className="pd-hero__offer" data-reveal>
                {p.offer}
              </p>
            )}
          </div>
          <div className="pd-hero__bar" data-reveal>
            {p.configurations.slice(0, 2).map((c) => (
              <div key={c.type}>
                <small>{c.type}</small>
                <strong>{c.price}</strong>
                <span>{c.size}</span>
              </div>
            ))}
            {p.builtUp && (
              <div>
                <small>Built-up</small>
                <strong>{p.builtUp}</strong>
                <span>{p.typology}</span>
              </div>
            )}
            <div className="pd-hero__cta">
              <Btn onClick={() => ask('Download Brochure', 'brochure')}>Brochure</Btn>
              <Btn variant="ghost" icon={false} onClick={() => ask('Book a Site Visit', 'site-visit')}>
                Site Visit
              </Btn>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky sub navigation */}
      <nav className="subnav" aria-label="Project sections">
        <div className="container subnav__inner">
          <strong>{p.name}</strong>
          <div className="subnav__links">
            {sections.map(([id, label]) => (
              <button key={id} className={current === id ? 'is-active' : ''} onClick={() => scrollToTarget(`#${id}`, { offset: -70 })}>
                {label}
              </button>
            ))}
          </div>
          <button className="btn btn--gold btn--sm" onClick={() => ask('Enquire Now')}>
            Enquire
          </button>
        </div>
      </nav>

      {/* Overview */}
      <section className="section pd-overview" id="overview">
        <div className="container">
          <div className="split-head">
            <div>
              <Eyebrow>{p.intro?.eyebrow || 'Overview'}</Eyebrow>
              <Split className="display">{p.intro?.title || p.tagline}</Split>
            </div>
            <div>
              <p className="lead" data-reveal>
                {p.summary}
              </p>
            </div>
          </div>
          {p.keyStats && (
            <div className="kstats" data-stagger>
              {p.keyStats.map((s) => (
                <div className="kstat" key={s.label}>
                  <div className="kstat__value">
                    <span data-count={s.value}>{s.value.toLocaleString('en-IN')}</span>
                    <sup>{s.suffix}</sup>
                  </div>
                  <strong>{s.label}</strong>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          )}
          <div className="pd-facts">
            <div className="facts" data-stagger="0.05">
              {(p.facts || [
                { label: 'Typology', value: p.typology },
                { label: 'Area', value: p.builtUp || p.area },
                { label: 'Location', value: p.location },
                { label: 'Status', value: p.status },
              ]).map((f) => (
                <div key={f.label}>
                  <small>{f.label}</small>
                  <strong>{f.value}</strong>
                </div>
              ))}
            </div>
            <ul className="highlights" data-stagger="0.06">
              {p.highlights.map((h) => (
                <li key={h}>
                  <Check size={18} strokeWidth={1.5} /> {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {p.offerBanner && (
        <section className="offer-banner">
          <div className="container">
            <button className="offer-banner__img" data-clip onClick={() => ask('Unlock Limited Period Offer', 'offer')} data-cursor="Unlock">
              <img src={p.offerBanner} alt={`${p.name} offer: ${p.offer}`} />
            </button>
          </div>
        </section>
      )}

      {/* Pricing */}
      {p.configurations.length > 0 && (
        <section className="section section--sand pd-pricing" id="pricing">
          <div className="container container--mid">
            <div className="center-head">
              <Eyebrow>Avail Limited Period Offers</Eyebrow>
              <Split className="display">
                Spaces That Fit Your <em>Lifestyle</em>
              </Split>
              <p className="muted" data-reveal>
                Choose from a range of thoughtfully designed configurations, crafted to suit your unique living needs.
              </p>
            </div>
            <div className="ptable" data-reveal>
              <div className="ptable__banner">
                <span>Register to unlock special offer price now!</span>
                <em>Exclusive Access</em>
              </div>
              <div className="ptable__head">
                <span>Type</span>
                <span>Area</span>
                <span>Price</span>
              </div>
              {p.configurations.map((c) => (
                <div className="ptable__row" key={c.type}>
                  <span>
                    <strong>{c.type}</strong>
                    {c.note && <small>{c.note}</small>}
                  </span>
                  <span>{c.size}</span>
                  <span>
                    <button className="unlock" onClick={() => ask(`Unlock Price: ${c.type}`, 'price')}>
                      <Lock size={14} strokeWidth={1.5} /> Unlock Price
                    </button>
                  </span>
                </div>
              ))}
            </div>
            <div className="center-cta" data-reveal>
              <Btn variant="dark" onClick={() => ask('Book a Site Visit', 'site-visit')}>
                Book a Site Visit
              </Btn>
            </div>
          </div>
        </section>
      )}

      {/* Amenities */}
      <section className="section pd-amenities" id="amenities">
        <div className="container">
          <div className="center-head">
            <Eyebrow>Curated Private Acreage</Eyebrow>
            <Split className="display">
              Discover a Lifestyle Where <em>Elegance</em> Meets Comfort
            </Split>
            <p className="muted" data-reveal>
              {p.lifestyleText || p.summary}
            </p>
          </div>
          {zones.length > 1 && (
            <div data-reveal>
              <Tabs items={zones.map((z) => z.zone)} active={zone} onChange={setZone} />
            </div>
          )}
          <div className="agrid" key={zone}>
            {zones[zone].items.map((a, i) => (
              <div className="acard" key={a.label} style={{ animationDelay: `${i * 0.05}s` }}>
                <Icon name={a.icon} size={30} />
                <span>{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section section--dark pd-location" id="location">
        <div className="container">
          <div className="center-head">
            <Eyebrow light>{p.category === 'Residential' && p.location.includes('Beng') ? 'Prime Bangalore East Corridor' : 'Location'}</Eyebrow>
            <Split className="display">
              Location <em>Highlights</em>
            </Split>
          </div>
          <div data-reveal>
            <Tabs items={locTabs} active={locTab} onChange={setLocTab} light />
          </div>
          <div className="loc-panel" key={locTab}>
            {locTab === 0 &&
              (p.locationMap ? (
                <button className="loc-map" onClick={() => setLb(-1)} data-cursor="Zoom">
                  <img src={p.locationMap} alt={`${p.name} location map`} />
                </button>
              ) : (
                <iframe
                  className="loc-iframe"
                  title={`${p.name} on Google Maps`}
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(p.location)}&z=12&output=embed`}
                />
              ))}
            {locTab > 0 && (
              <div className="dist">
                {(locTab === 1 ? p.connectivity || [] : p.metro || []).map((d) => (
                  <div className="dist__item" key={d.place}>
                    <Icon name={d.icon} size={26} />
                    <span>{d.place}</span>
                    <strong>{d.time}</strong>
                  </div>
                ))}
                {locTab === 1 && !p.connectivity && <p className="muted-light">Connectivity details coming soon.</p>}
              </div>
            )}
          </div>
          <div className="center-cta" data-reveal>
            <Btn onClick={() => ask('Get Instant Callback', 'callback')}>Get Instant Callback</Btn>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="section pd-plans" id="plans">
        <div className="container">
          <div className="center-head">
            <Eyebrow>Architectural Blueprint</Eyebrow>
            <Split className="display">
              Building <em>Plans</em>
            </Split>
          </div>
          <div data-reveal>
            <Tabs items={['Master Plan', 'Floor Plan']} active={planTab} onChange={setPlanTab} />
          </div>
          <div className="plan" key={planTab} data-reveal>
            {planTab === 0 && p.masterPlan ? (
              <button className="plan__img" onClick={() => setLb(-2)} data-cursor="Zoom">
                <img src={p.masterPlan} alt={`${p.name} master plan`} />
              </button>
            ) : (
              <div className="plan__locked">
                <img src={p.masterPlan || p.image} alt="" />
                <div>
                  <Lock size={30} strokeWidth={1.25} />
                  <h3>{planTab === 0 ? 'Master plan' : 'Floor plans'} available on request</h3>
                  <p>Share your details to receive detailed {planTab === 0 ? 'master' : 'floor'} plans for every configuration.</p>
                  <Btn onClick={() => ask(planTab === 0 ? 'Request Master Plan' : 'Request Floor Plans', 'plans')}>Request Plans</Btn>
                </div>
              </div>
            )}
            <div className="plan__foot">
              <span>{p.planNote || 'Approved plans • Detailed specifications on request'}</span>
              <div>
                <Btn variant="dark" onClick={() => ask('Book a Site Visit', 'site-visit')}>
                  Book a Site Visit
                </Btn>
                <Btn variant="outline" icon={false} onClick={() => ask('Download Plans PDF', 'plans')}>
                  <Download size={16} /> Download PDF
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section section--sand pd-gallery" id="gallery">
        <div className="container">
          <div className="center-head">
            <Eyebrow>Immersion & Craft</Eyebrow>
            <Split className="display">Gallery</Split>
          </div>
          <div className="pgal" data-stagger="0.06">
            {gallery.map((g, i) => (
              <button key={g + i} className={`pgal__item pgal__item--${i % 6}`} onClick={() => setLb(i)} data-cursor="Open">
                <img src={g.replace(/w=\d+/, 'w=1200')} alt={`${p.name} ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
          <div className="center-cta" data-reveal>
            <Btn variant="dark" onClick={() => ask('Download Brochure', 'brochure')}>
              Download Brochure
            </Btn>
          </div>

          <div className="walk" data-clip>
            <img src={gallery[gallery.length - 1]} alt="" data-parallax="6" />
            <div className="walk__overlay">
              <span className="eyebrow eyebrow--light">Virtual Walkthrough</span>
              <h3 className="display display--md">
                Experience the {p.name.replace('Meda ', '')} lifestyle
              </h3>
              <button className="walk__play" onClick={() => ask('Request Virtual Walkthrough', 'walkthrough')} data-magnetic aria-label="Play walkthrough">
                <Play size={28} strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications & FAQ */}
      {p.specifications && (
        <section className="section pd-specs">
          <div className="container faq__grid">
            <div className="faq__aside">
              <Eyebrow>Specifications</Eyebrow>
              <Split className="display">
                Built with <em>care</em>, down to the details.
              </Split>
            </div>
            <Accordion
              items={p.specifications}
              render={(s) => (
                <ul className="spec-list">
                  {s.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            />
          </div>
        </section>
      )}

      {/* Site visit */}
      <section className="section section--dark pd-visit" id="visit">
        <div className="container visit__grid">
          <div>
            <Eyebrow light>Concierge Host</Eyebrow>
            <Split className="display">
              Book A <em>Site Visit</em>
            </Split>
            <p className="muted-light" data-reveal>
              We are waiting to host you and welcome you home. Kindly fill in your details to book your visit.
            </p>
            <ul className="visit__info" data-stagger>
              <li>
                <MapPin size={20} strokeWidth={1.25} /> {p.address || p.location}
              </li>
              <li>
                <Clock size={20} strokeWidth={1.25} /> {p.visitHours || 'Open Daily: 9:30 AM – 6:30 PM'}
              </li>
              {p.visitNote && (
                <li>
                  <Car size={20} strokeWidth={1.25} /> {p.visitNote}
                </li>
              )}
            </ul>
          </div>
          <div className="form-card" data-reveal>
            <h3>Schedule your visit</h3>
            <p className="muted">Pick a convenient time and our team will confirm your slot.</p>
            <EnquiryForm defaultProject={p.name} subject="site-visit" />
          </div>
        </div>
      </section>

      <section className="section pd-faq">
        <div className="container faq__grid">
          <div className="faq__aside">
            <Eyebrow>FAQs</Eyebrow>
            <Split className="display">
              Good to <em>know</em>.
            </Split>
          </div>
          <Accordion items={faqs.slice(0, 5)} />
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--sand pd-more">
          <div className="container">
            <div className="row-head">
              <div>
                <Eyebrow>Explore More</Eyebrow>
                <Split className="display display--md">
                  Other <em>projects</em>
                </Split>
              </div>
              <Btn to="/projects" variant="outline">
                All Projects
              </Btn>
            </div>
            <div className="project-grid project-grid--light" data-stagger>
              {others.map((x, i) => (
                <ProjectCard key={x.slug} p={x} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={lb === -1 ? [p.locationMap] : lb === -2 ? [p.masterPlan] : gallery}
        index={lb == null ? null : lb < 0 ? 0 : lb}
        onClose={() => setLb(null)}
        onIndex={(n) => (lb < 0 ? null : setLb(n))}
      />
    </div>
  );
}
