import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';

const Dash = () => <span className="w-10 h-1 md:w-32 bg-gold" />;

export default function ServiceSummary() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.utils.toArray(ref.current.children).forEach((row, i) => {
      // The rows drift over the length of the whole page, so they stay readable here.
      gsap.to(row, { xPercent: [20, -30, 100, -100][i], scrollTrigger: { start: 0, end: 'max', scrub: true } });
    });
  }, []);
  return (
    <section ref={ref} className="mt-20 overflow-hidden font-light leading-snug text-center mb-42 contact-text-responsive">
      <p>Architecture</p>
      <p className="flex items-center justify-center gap-3 translate-x-16"><span className="font-normal">Development</span><Dash />Deployment</p>
      <p className="flex items-center justify-center gap-3 -translate-x-48">APIs<Dash /><i>FrontEnds</i><Dash />Scalability</p>
      <p className="translate-x-48">Databases</p>
    </section>
  );
}
