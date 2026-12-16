import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { blogs } from '@meda/shared';
import { usePageAnimations } from '../lib/motion.js';
import { Split } from '../components/ui.jsx';
import { formatDate } from '../api.js';

// Journal as a magazine: a light masthead, category filters with counts,
// one featured story laid out wide, then the rest as a three-column grid.
export default function Blogs() {
  const ref = useRef(null);
  const cats = ['All', ...new Set(blogs.map((b) => b.category))];
  const count = (c) => (c === 'All' ? blogs.length : blogs.filter((b) => b.category === c).length);
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? blogs : blogs.filter((b) => b.category === cat);
  const [first, ...rest] = list;
  usePageAnimations(ref, [cat]);

  return (
    <div ref={ref} className="jpage">
      <header className="jmast">
        <div className="container">
          <nav className="crumbs jmast__crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / Blogs
          </nav>
          <div className="jmast__row">
            <div>
              <Split as="h1" className="jmast__title">
                Journal
              </Split>
              <p className="jmast__intro" data-reveal>
                Buying guides, market notes and design stories from the Meda team.
              </p>
            </div>
            <div className="jfilter" role="tablist" aria-label="Filter by category" data-reveal>
              {cats.map((c) => (
                <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? 'is-active' : ''} onClick={() => setCat(c)}>
                  {c}
                  <sup>{count(c)}</sup>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="section jbody">
        <div className="container" key={cat}>
          {first && (
            <Link to={`/blogs/${first.slug}`} className="jfeature" data-reveal data-cursor="Read">
              <span className="jfeature__img">
                <img src={first.image} alt={first.title} />
              </span>
              <span className="jfeature__body">
                <small className="jmeta">
                  <b>{first.category}</b> {formatDate(first.date)} · {first.readTime}
                </small>
                <strong className="jfeature__title">{first.title}</strong>
                <span className="jfeature__excerpt">{first.excerpt}</span>
                <span className="link-arrow">
                  Read article <ArrowRight size={16} />
                </span>
              </span>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="jgrid" data-stagger>
              {rest.map((b) => (
                <Link key={b.slug} to={`/blogs/${b.slug}`} className="jcard" data-cursor="Read">
                  <span className="jcard__img">
                    <img src={b.image} alt={b.title} loading="lazy" />
                  </span>
                  <small className="jmeta">
                    <b>{b.category}</b> {formatDate(b.date)} · {b.readTime}
                  </small>
                  <strong className="jcard__title">{b.title}</strong>
                  <span className="jcard__excerpt">{b.excerpt}</span>
                  <span className="jcard__go" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={1.5} />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
