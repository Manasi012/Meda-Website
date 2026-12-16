import { useRef } from 'react';
import { images, site } from '@meda/shared';
import { usePageAnimations } from '../lib/motion.js';
import { PageHero } from '../components/ui.jsx';
import { ContactSection, FaqSection } from '../components/sections.jsx';

export default function Contact() {
  const ref = useRef(null);
  usePageAnimations(ref);
  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            We would love to <em>hear</em> from you.
          </>
        }
        text="Visit us, call us or send an enquiry. Our team responds within one working day."
        image={images.contact}
        crumbs={[{ label: 'Contact' }]}
      />
      <ContactSection />
      <section className="map-sec">
        <iframe
          title="Meda Constructions on Google Maps"
          loading="lazy"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=12&output=embed`}
        />
      </section>
      <FaqSection />
    </div>
  );
}
