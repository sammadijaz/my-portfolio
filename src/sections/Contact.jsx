import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';
import SectionHeader from '../components/SectionHeader';
import Cta from '../components/Cta';
import Marquee from '../components/Marquee';
import { socials } from '../data';

const closing = Array(3).fill("You Just Imagine, I'll Code");
const value = 'text-xl md:text-2xl lg:text-3xl transition-colors duration-200 hover:text-gold';
const Row = ({ label, children }) => <div className="contact-row"><h3 className="pb-2 mb-2 border-b border-white/30">{label}</h3>{children}</div>;

export default function Contact() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from('.contact-row', { y: 100, opacity: 0, delay: 0.5, duration: 1, stagger: 0.3, ease: 'back.out', scrollTrigger: '.contact-row' });
  }, { scope: ref });
  return (
    <section ref={ref} id="contact" className="flex flex-col justify-between min-h-screen bg-black">
      <SectionHeader eyebrow="You Dream it, I code it" title="Contact" color="text-white" text="Got a question or any project idea? I'd love to hear about it and discuss further!" />
      <div className="flex flex-col gap-10 px-10 mb-10 font-light text-white text-[26px] leading-none uppercase lg:text-[32px]">
        <Row label="E-Mail"><a href="mailto:iamsammadijaz@gmail.com" className={`${value} tracking-wider lowercase`}>iamsammadijaz@gmail.com</a></Row>
        <Row label="Phone"><a href="tel:+923002612932" className={value}>+92-300-2612-932</a></Row>
        <Row label="Social Media">
          <div className="flex flex-wrap gap-x-4">{socials.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={`${value} leading-loose tracking-widest`}>{`{ ${s.name} }`}</a>)}</div>
        </Row>
        <Row label="Send a Message"><div className="mt-6"><Cta to="/contact" icon="mail" dark move="group-hover:scale-110">Open Contact Form</Cta></div></Row>
      </div>
      <Marquee items={closing} className="text-white" />
    </section>
  );
}
