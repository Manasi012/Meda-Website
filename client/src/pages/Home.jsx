import { useRef } from 'react';
import { usePageAnimations } from '../lib/motion.js';
import {
  Hero,
  Marquee,
  AboutIntro,
  Signature,
  ProjectsRail,
  Values,
  Timeline,
  Lifestyle,
  Process,
  Founder,
  Gallery,
  Testimonials,
  FaqSection,
  CareersCta,
  RecentBlogs,
  ContactSection,
  StatsBand,
} from '../components/sections.jsx';

export default function Home() {
  const ref = useRef(null);
  usePageAnimations(ref);
  return (
    <div ref={ref}>
      <Hero />
      <Marquee />
      <AboutIntro />
      <Signature />
      <ProjectsRail />
      <section className="section section--dark stats-sec">
        <div className="container">
          <StatsBand />
        </div>
      </section>
      <Values />
      <Lifestyle />
      <Timeline />
      <Process />
      <Founder />
      <Gallery />
      <Testimonials />
      <FaqSection />
      <CareersCta />
      <RecentBlogs />
      <ContactSection />
    </div>
  );
}
