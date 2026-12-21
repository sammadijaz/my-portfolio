import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';
import Cta from '../components/Cta';
import Marquee from '../components/Marquee';

const values = ['Innovation', 'Precision', 'Trust', 'Collaboration', 'Excellence'];
const invite = Array(5).fill('contact me');

export default function ContactSummary() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.to(ref.current, { scrollTrigger: { trigger: ref.current, start: 'center center', end: '+=800 center', scrub: 0.5, pin: true } });
    gsap.from('.cta', { y: 50, opacity: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: '.cta', start: 'top 85%' } });
  }, { scope: ref });
  return (
    <section ref={ref} className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16">
      <Marquee items={values} />
      <p className="overflow-hidden font-light text-center contact-text-responsive">
        "Let's build a<br /><span className="font-normal">memorable</span> & <i>inspiring</i><br />web application <span className="text-gold">together</span>"
      </p>
      <div className="cta"><Cta to="/contact" icon="message" move="group-hover:scale-110">Start a Conversation</Cta></div>
      <Marquee items={invite} reverse icon="square" className="text-black border-black border-y-2" iconClassName="stroke-gold stroke-2 text-primary" />
    </section>
  );
}
