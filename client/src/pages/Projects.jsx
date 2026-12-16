import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { images, projectCategories, projects } from '@meda/shared';
import { usePageAnimations } from '../lib/motion.js';
import { Btn, PageHero, Split } from '../components/ui.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';
import { CareersCta, Marquee } from '../components/sections.jsx';

const statusLabel = (s) => `${s} Project`;

export default function Projects() {
  const ref = useRef(null);
  const [params, setParams] = useSearchParams();
  const category = projectCategories.includes(params.get('category')) ? params.get('category') : 'Residential';
  const list = projects.filter((p) => p.category === category);
  const { open } = useEnquiry();
  usePageAnimations(ref, [category]);

  return (
    <div ref={ref}>
      <PageHero
        eyebrow="Our Projects"
        title={
          <>
            Spaces that shape <em>communities</em>.
          </>
        }
        text="Residential, commercial and infrastructure projects delivered with quality, transparency and on time."
        image={images.heroSlides[0].src}
        crumbs={[{ label: 'Projects' }]}
      />

      <section className="section projects-page">
        <div className="container">
          <div className="ptabs" role="tablist">
            {projectCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                className={category === c ? 'is-active' : ''}
                onClick={() => setParams({ category: c })}
              >
                {c}
                <sup>{String(projects.filter((p) => p.category === c).length).padStart(2, '0')}</sup>
              </button>
            ))}
          </div>

          <div className="prows" key={category}>
            {list.map((p, i) => {
              const second = (p.gallery || []).find((g) => g !== p.image) || p.image;
              return (
                <article key={p.slug} className={`prow ${i % 2 ? 'prow--rev' : ''}`}>
                  <Link to={`/projects/${p.slug}`} className="prow__main" data-clip data-cursor="View">
                    <img src={p.image} alt={p.name} data-parallax="6" />
                    <span className="prow__index">{String(i + 1).padStart(2, '0')}</span>
                  </Link>
                  <div className="prow__side">
                    <div className="prow__info">
                      <span className={`tag ${p.status === 'Completed' ? 'tag--dark' : 'tag--gold'}`} data-reveal>
                        {statusLabel(p.status)}
                      </span>
                      <Split as="h2" className="display display--md">
                        {p.name}
                      </Split>
                      <p className="prow__loc" data-reveal>
                        <MapPin size={16} strokeWidth={1.5} /> {p.location}
                      </p>
                      <p className="prow__meta" data-reveal>
                        {p.typology.includes('Apartment') ? 'Apartment' : p.typology} | Area {p.builtUp || p.area}
                      </p>
                      <p className="muted" data-reveal>
                        {p.summary}
                      </p>
                      <div className="prow__actions" data-reveal>
                        <Btn to={`/projects/${p.slug}`} variant="dark">
                          View Project
                        </Btn>
                        <button className="link-arrow" onClick={() => open({ project: p.name })}>
                          Enquire
                        </button>
                      </div>
                    </div>
                    <Link to={`/projects/${p.slug}`} className="prow__second" data-clip data-cursor="View">
                      <img src={second} alt="" loading="lazy" />
                    </Link>
                  </div>
                </article>
              );
            })}
            {list.length === 0 && <p className="muted">New projects in this category are coming soon.</p>}
          </div>
        </div>
      </section>
      <Marquee dark />
      <CareersCta />
    </div>
  );
}
