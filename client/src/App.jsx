import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { initSmoothScroll, scrollToTarget, ScrollTrigger, intro } from './lib/motion.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import { EnquiryProvider } from './components/Enquiry.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Careers from './pages/Careers.jsx';
import Blogs from './pages/Blogs.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function RouteEffects() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [curtain, setCurtain] = useState(0);

  useLayoutEffect(() => {
    scrollToTarget(0, { offset: 0, immediate: true });
    if (first.current) {
      first.current = false;
      return;
    }
    intro.delay = 0.35;
    setCurtain((c) => c + 1);
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, [pathname]);

  return curtain ? <div className="curtain" key={curtain} aria-hidden="true" /> : null;
}

export default function App() {
  // The preloader plays only when the site is opened on the homepage.
  // On any other page there is no loader, so intro animations start right away.
  const [loading, setLoading] = useState(() => {
    const home = window.location.pathname === '/';
    if (!home) intro.delay = 0;
    return home;
  });

  useEffect(() => {
    initSmoothScroll();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <EnquiryProvider>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <Cursor />
      <RouteEffects />
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </EnquiryProvider>
  );
}
