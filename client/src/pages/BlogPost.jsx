import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Link2 } from 'lucide-react';
import { blogs } from '@meda/shared';
import { formatDate } from '../api.js';
import { usePageAnimations } from '../lib/motion.js';
import { BlogCard, Btn, Split } from '../components/ui.jsx';
import { useEnquiry } from '../components/Enquiry.jsx';
import NotFound from './NotFound.jsx';

export default function BlogPost() {
  const { slug } = useParams();
  const b = blogs.find((x) => x.slug === slug);
  const more = blogs.filter((x) => x.slug !== slug).slice(0, 3);
  const ref = useRef(null);
  const { open } = useEnquiry();
  usePageAnimations(ref, [slug]);
  if (!b) return <NotFound />;

  return (
    <div ref={ref}>
      <article className="article">
        <header className="article__head container container--narrow">
          <Link to="/blogs" className="link-arrow" data-reveal>
            <ArrowLeft size={16} /> Journal
          </Link>
          <div className="bcard__meta" data-reveal>
            <span>{b.category}</span>
            <span>{formatDate(b.date)}</span>
            <span>{b.readTime}</span>
          </div>
          <Split as="h1" className="display">
            {b.title}
          </Split>
          <p className="lead" data-reveal>
            {b.excerpt}
          </p>
        </header>
        <div className="container">
          <div className="article__img" data-clip>
            <img src={b.image.replace('w=1200', 'w=2200')} alt={b.title} data-parallax="6" />
          </div>
        </div>
        <div className="container article__wrap">
          <aside className="article__share" data-reveal>
            <small>Share</small>
            <button onClick={() => navigator.clipboard?.writeText(window.location.href)} aria-label="Copy link">
              <Link2 size={18} strokeWidth={1.5} />
            </button>
          </aside>
          <div className="article__body">
            {b.body.map((part, i) =>
              typeof part === 'string' ? (
                <p key={i} data-reveal>
                  {part}
                </p>
              ) : (
                <h2 key={i} data-reveal>
                  {part.h}
                </h2>
              )
            )}
            <div className="article__cta" data-reveal>
              <div>
                <strong>Looking for your next home?</strong>
                <span>Talk to our team about Meda East Winds and upcoming launches.</span>
              </div>
              <Btn onClick={() => open()}>Enquire Now</Btn>
            </div>
          </div>
        </div>
      </article>
      <section className="section section--sand">
        <div className="container">
          <Split className="display display--md">
            Continue <em>reading</em>
          </Split>
          <div className="blog-grid" data-stagger>
            {more.map((x) => (
              <BlogCard key={x.slug} b={x} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
