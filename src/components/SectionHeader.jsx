import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';
import TextLines from './TextLines';

/** The signature block: tracked eyebrow, huge title on a full-width rule, statement on the right. */
export default function SectionHeader({ eyebrow, title, text, color, onScroll = true, as: Title = 'h2' }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.timeline({ scrollTrigger: onScroll ? ref.current : undefined })
      .from(ref.current, { y: '50vh', duration: 1, ease: 'circ.out' })
      .from('.reveal', { opacity: 0, y: 200, duration: 1, ease: 'circ.out' }, '<+0.2');
  }, { scope: ref });
  return (
    <div ref={ref} className={color}>
      <div className="overflow-hidden">
        <div className="reveal flex flex-col justify-center gap-12 pt-16 sm:gap-16">
          <p className="px-10 text-sm font-light tracking-[0.5rem] uppercase">{eyebrow}</p>
          <Title className="px-7 uppercase banner-text-responsive leading-9 sm:leading-16 lg:leading-20">{title}</Title>
        </div>
      </div>
      <div className="px-10 py-12 border-t-2 border-current sm:py-16 text-end">
        <TextLines text={text} className="font-light uppercase value-text-responsive" />
      </div>
    </div>
  );
}
