import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/motion.js';

// Gold ring cursor with a label on [data-cursor] elements, and magnetic pull on [data-magnetic].
export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const [label, setLabel] = useState('');
  const [state, setState] = useState('');

  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.documentElement.classList.add('has-cursor');
    const xr = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' });
    const yr = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' });
    const xd = gsap.quickTo(dot.current, 'x', { duration: 0.1 });
    const yd = gsap.quickTo(dot.current, 'y', { duration: 0.1 });
    let magnet = null;

    const move = (e) => {
      xr(e.clientX);
      yr(e.clientY);
      xd(e.clientX);
      yd(e.clientY);
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        gsap.to(magnet, {
          x: (e.clientX - (r.left + r.width / 2)) * 0.3,
          y: (e.clientY - (r.top + r.height / 2)) * 0.4,
          duration: 0.6,
          ease: 'power3.out',
        });
      }
    };
    const over = (e) => {
      const labelled = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button, select, input, textarea, label');
      setLabel(labelled ? labelled.dataset.cursor : '');
      setState(labelled ? 'label' : link ? 'link' : '');
      const m = e.target.closest('[data-magnetic]');
      if (m !== magnet) {
        if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
        magnet = m;
      }
    };
    const leave = () => setState('hidden');
    const enter = () => setState('');

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, []);

  return (
    <>
      <div className={`cursor cursor--${state || 'idle'}`} ref={ring} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div className={`cursor-dot cursor-dot--${state || 'idle'}`} ref={dot} aria-hidden="true" />
    </>
  );
}
