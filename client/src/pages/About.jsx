import { useRef } from 'react';
import { about, aboutPage, images, legacy } from '@meda/shared';
import { usePageAnimations } from '../lib/motion.js';
import { Icon } from '../lib/icons.jsx';
import { Btn, Eyebrow, PageHero, ScrubWords, Split } from '../components/ui.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';

// About has only its own sections (overview, philosophy, sustainability).
// Homepage sections (Why Meda, Journey, Process, Founder, stats, marquee) are not repeated here.
export default function About() {
  const ref = useRef(null);
  usePageAnimations(ref);
  const { open } = useEnquiry();
  const { overview, philosophy, sustainability } = aboutPage;

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Four decades of building <em>trust</em>.
          </>
        }
        text={about.title}
        image={images.about}
        crumbs={[{ label: 'About Us' }]}
      />

      {/* Overview */}
      <section className="section overview">
        <div className="container overview__grid">
          <div>
            <Eyebrow>Overview</Eyebrow>
            <Split as="h2" className="display">
              MEDA <em>Constructions</em>
            </Split>
            <p className="lead" data-reveal>
              {about.body}
            </p>
            <p className="muted" data-reveal>
              {legacy.body}
            </p>
            <div data-reveal>
              <Btn to="/contact" variant="dark">
                Contact Us
              </Btn>
            </div>
          </div>
          <div className="overview__media">
            <div className="overview__img" data-clip>
              <img src={overview.image} alt="Meda interiors" data-parallax="8" />
            </div>
            <div className="overview__badge" data-reveal>
              <strong data-count="50">50</strong>
              <sup>+</sup>
              <span>Lakh sq ft delivered</span>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section philosophy">
        <div className="container philosophy__grid">
          <div className="philosophy__label">
            <Split as="h2" className="display display--md">
              Our Company <em>Philosophy</em>
            </Split>
          </div>
          <div className="philosophy__card" data-reveal>
            <span className="eyebrow eyebrow--light">{philosophy.eyebrow}</span>
            <h3>{philosophy.title}</h3>
            <p>{philosophy.text}</p>
            <Btn onClick={() => open()} variant="ghost">
              Contact
            </Btn>
          </div>
        </div>
        <div className="container mv" data-stagger>
          <article className="mv__card">
            <small>Our Mission</small>
            <p>{about.mission}</p>
          </article>
          <article className="mv__card">
            <small>Our Vision</small>
            <p>{about.vision}</p>
          </article>
        </div>
      </section>

      {/* Sustainability */}
      <section className="section sustain">
        <div className="container sustain__grid">
          <div>
            <Eyebrow>{sustainability.eyebrow}</Eyebrow>
            <Split className="display">
              Committed to Sustainability, Building a <em>Greener</em> Tomorrow
            </Split>
            <ScrubWords className="sustain__text" text={sustainability.text} />
            <div className="sustain__points" data-stagger>
              {sustainability.points.map((p) => (
                <div className="sustain__point" key={p.title}>
                  <Icon name={p.icon} size={26} />
                  <div>
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="sustain__img" data-clip>
            <img src={sustainability.image} alt="Sustainable living" data-parallax="10" />
          </div>
        </div>
      </section>
    </div>
  );
}
