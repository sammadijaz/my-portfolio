// One place for GSAP, its plugins and smooth scrolling.
import gsap from 'gsap';
import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, Observer, useGSAP);

export const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// With reduced motion, everything simply starts where it would have ended.
if (calm) gsap.globalTimeline.timeScale(1000);

const lenis = calm ? null : new Lenis();
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
export const scrollTo = (target, seconds = 2) => {
  if (lenis) lenis.scrollTo(target, seconds ? { duration: seconds, force: true } : { immediate: true, force: true });
  else if (target === 0) window.scrollTo(0, 0);
  else document.querySelector(target)?.scrollIntoView();
};
export { gsap, Observer, ScrollTrigger, useGSAP };
