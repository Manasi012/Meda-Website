import { useRef } from 'react';
import { Briefcase, Clock, MapPin } from 'lucide-react';
import { careers, images, site } from '@meda/shared';
import { usePageAnimations } from '../lib/motion.js';
import { Icon } from '../lib/icons.jsx';
import { Accordion, Btn, Eyebrow, PageHero, ScrubWords, Split } from '../components/ui.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';
import { Marquee } from '../components/sections.jsx';

export default function Careers() {
  const ref = useRef(null);
  usePageAnimations(ref);
  const { open } = useEnquiry();
  const apply = (role) =>
    open({
      title: role ? `Apply: ${role}` : 'Send Your Profile',
      subject: 'careers',
      message: role ? `I would like to apply for the ${role} role.` : '',
      text: `Share your details and our HR team will get in touch. You can also email your CV to ${site.emails.careers}.`,
    });

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Careers @ Meda Constructions"
        title={
          <>
            Build a <em>future</em> with us.
          </>
        }
        text="Join a team that has been shaping skylines and communities for over 39 years."
        image={images.careers}
        crumbs={[{ label: 'Careers' }]}
      />

      <section className="section">
        <div className="container careers-intro">
          <div>
            <Eyebrow>Life at Meda</Eyebrow>
            <Split className="display">
              Where builders <em>grow</em>.
            </Split>
          </div>
          <ScrubWords className="statement statement--sm" text={careers.intro} />
        </div>
        <div className="container perks" data-stagger>
          {careers.perks.map((p, i) => (
            <article className="value" key={p.title}>
              <span className="value__num">{String(i + 1).padStart(2, '0')}</span>
              <Icon name={p.icon} size={34} className="value__icon" />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Marquee dark words={['Engineering', 'Design', 'Sales', 'Customer Relations', 'Contracts', 'Projects']} />

      <section className="section section--sand openings">
        <div className="container faq__grid">
          <div className="faq__aside">
            <Eyebrow>Current Openings</Eyebrow>
            <Split className="display">
              Find your <em>role</em>.
            </Split>
            <p className="muted" data-reveal>
              Don’t see a role that fits? We are always happy to hear from talented people.
            </p>
            <div data-reveal>
              <Btn variant="dark" onClick={() => apply()}>
                Send Your Profile
              </Btn>
            </div>
          </div>
          <Accordion
            items={careers.openings.map((o) => ({ ...o, q: o.role }))}
            render={(o) => (
              <div className="job">
                <div className="job__meta">
                  <span><Briefcase size={15} strokeWidth={1.5} /> {o.dept}</span>
                  <span><MapPin size={15} strokeWidth={1.5} /> {o.location}</span>
                  <span><Clock size={15} strokeWidth={1.5} /> {o.type} · {o.exp}</span>
                </div>
                <p>{o.text}</p>
                <Btn onClick={() => apply(o.role)}>Apply Now</Btn>
              </div>
            )}
          />
        </div>
      </section>
    </div>
  );
}
