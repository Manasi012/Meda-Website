import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Delay before the hero intro plays: long on first load (behind the preloader), zero afterwards.
export const intro = { delay: reducedMotion ? 0 : 2.6 };

let lenis = null;

export function initSmoothScroll() {
  if (lenis || reducedMotion) return lenis;
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  // Late-loading images shift the layout: recalculate trigger positions once they settle.
  let t;
  document.addEventListener(
    'load',
    (e) => {
      if (e.target.tagName !== 'IMG') return;
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 200);
    },
    true
  );
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

export function scrollToTarget(target, { offset = -90, immediate = false } = {}) {
  if (lenis) lenis.scrollTo(target, { offset, immediate, duration: 1.4 });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    const top = typeof target === 'number' ? target : el ? el.getBoundingClientRect().top + window.scrollY + offset : 0;
    window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
  }
}

export const lockScroll = (locked) => {
  if (lenis) locked ? lenis.stop() : lenis.start();
  document.documentElement.classList.toggle('is-locked', locked);
};

/**
 * Wires the shared scroll animations for everything inside `scope`:
 *  [data-split]        heading words rise out of a mask
 *  [data-reveal]       fade + rise (data-delay for stagger)
 *  [data-stagger]      children reveal one after another
 *  [data-clip]         image wipes in from the bottom
 *  [data-parallax=N]   element drifts N% against the scroll
 *  [data-scrub-words]  words brighten as you scroll through the paragraph
 *  [data-line]         rule draws from left to right
 *  [data-count]        number counts up
 */
export function usePageAnimations(scope, deps = []) {
  useGSAP(
    () => {
      if (reducedMotion) return;
      const q = gsap.utils.selector(scope);
      // Elements already on screen wait for the preloader / page curtain.
      const lead = (el) => (el.getBoundingClientRect().top < window.innerHeight ? intro.delay : 0) + (+el.dataset.delay || 0);

      q('[data-split]').forEach((el) => {
        gsap.fromTo(el.querySelectorAll('.wi'), { yPercent: 115, rotate: 3 }, {
          yPercent: 0,
          rotate: 0,
          duration: 1.3,
          ease: 'expo.out',
          stagger: 0.035,
          delay: lead(el),
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      q('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 60, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 1.3,
          ease: 'expo.out',
          delay: lead(el),
          scrollTrigger: { trigger: el, start: 'top 90%' },
        });
      });

      q('[data-stagger]').forEach((el) => {
        gsap.fromTo(el.children, { y: 50, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 1.1,
          ease: 'expo.out',
          stagger: +el.dataset.stagger || 0.09,
          delay: lead(el),
          scrollTrigger: { trigger: el, start: 'top 85%' },
        });
      });

      q('[data-clip]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.6,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          }
        );
        const im = el.querySelector('img');
        if (im) gsap.from(im, { scale: 1.35, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });

      q('[data-parallax]').forEach((el) => {
        const amt = +el.dataset.parallax || 12;
        gsap.fromTo(
          el,
          { yPercent: -amt },
          {
            yPercent: amt,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });

      q('[data-scrub-words]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('.sw'),
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
          }
        );
      });

      q('[data-line]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 90%' } }
        );
      });

      q('[data-count]').forEach((el) => {
        const obj = { v: 0 };
        const target = +el.dataset.count;
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = String(Math.round(obj.v)).padStart(2, '0')),
        });
      });
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}
