import { useRef, useState } from 'react';
import { gsap, useGSAP, lockScroll, reducedMotion } from '../lib/motion.js';

// The Meda logo mark (traced from /images/logo-navy.png). It builds piece by piece:
// each part rises from the ground, then the "A" bar slides in. PARTS order = build order.
const PARTS = [
  { tone: 'main', points: '10,63 10,38.5 46.5,2 49,2 49,11 18,42 18,63' },
  { tone: 'sky', points: '25,35 33,27 33,63 25,63' },
  { tone: 'sky', points: '40,20 49,11 49,63 40,63' },
  { tone: 'sky', points: '55,1 64,9 64,63 55,63' },
  { tone: 'main', points: '64,9 80,25 80,63 71,63 71,29 64,22' },
];

export default function Preloader({ onDone }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useGSAP(
    () => {
      if (reducedMotion) return onDone();
      lockScroll(true);
      const counter = { v: 0 };
      gsap
        .timeline({
          onComplete: () => {
            lockScroll(false);
            onDone();
          },
        })
        .from('.pl__part', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.55, ease: 'expo.out', stagger: 0.14 }, 0)
        .from('.pl__bar-a', { scaleX: 0, transformOrigin: '0% 50%', duration: 0.4, ease: 'expo.out' }, 0.75)
        .from('.pl__letter', { yPercent: 120, duration: 1.1, ease: 'expo.out', stagger: 0.07 }, 0.2)
        .from('.pl__sub', { autoAlpha: 0, y: 10, duration: 0.8, ease: 'power3.out' }, 0.6)
        .to(counter, { v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: () => setN(Math.round(counter.v)) }, 0)
        .to('.pl__bar i', { scaleX: 1, duration: 1.7, ease: 'power2.inOut' }, 0)
        .to('.pl__inner', { yPercent: -40, autoAlpha: 0, duration: 0.7, ease: 'expo.in' }, 1.8)
        .to(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, 2.1);
    },
    { scope: ref }
  );

  return (
    <div className="pl" ref={ref} aria-hidden="true">
      <div className="pl__inner">
        <svg className="pl__mark" viewBox="8 0 74 64" width="96" height="83">
          {PARTS.map((p, i) => (
            <polygon key={i} className={`pl__part pl__part--${p.tone}`} points={p.points} />
          ))}
          <rect className="pl__bar-a pl__part--main" x="64" y="41" width="7" height="9" />
        </svg>
        <div className="pl__word">
          {'MEDA'.split('').map((l, i) => (
            <span key={i} className="pl__mask">
              <span className="pl__letter">{l}</span>
            </span>
          ))}
        </div>
        <div className="pl__sub">Constructions · 39+ Years of Legacy</div>
        <div className="pl__bar">
          <i />
        </div>
        <div className="pl__count">{String(n).padStart(3, '0')}</div>
      </div>
    </div>
  );
}
