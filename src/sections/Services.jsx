import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';
import SectionHeader from '../components/SectionHeader';
import { servicesData } from '../data';

export default function Services() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.utils.toArray('.service').forEach((el) => gsap.from(el, { y: 200, duration: 1, ease: 'circ.out', scrollTrigger: { trigger: el, start: 'top 80%' } }));
  }, { scope: ref });
  return (
    <section ref={ref} id="services" className="min-h-screen bg-black rounded-t-4xl">
      <SectionHeader eyebrow="Behind the scene, Beyond the scene" title="Service" color="text-white" text="I build secure, high-performance full-stack apps with smooth UX to drive growth not headaches." />
      {servicesData.map((service, i) => (
        // On wide screens the cards stack like a deck, each one leaving the title above it in view.
        <article
          key={service.title}
          className="service sticky top-0 flex flex-col gap-6 px-10 pt-6 pb-12 font-light text-white bg-black border-t-2 border-white/30 md:top-(--stack) md:mb-(--gap)"
          style={{ '--stack': `calc(10vh + ${i * 5}em)`, '--gap': `${(servicesData.length - i - 1) * 5}rem` }}
        >
          <h3 className="text-4xl lg:text-5xl">{service.title}</h3>
          <p className="text-xl leading-relaxed tracking-widest lg:text-2xl text-white/60 text-pretty">{service.description}</p>
          <ol className="mt-6">
            {service.items.map((item, n) => (
              <li key={item.title} className="flex items-baseline py-4 text-3xl border-white/30 not-last:border-b">
                <span className="mr-12 text-2xl text-white/60">0{n + 1}</span>{item.title}
              </li>
            ))}
          </ol>
        </article>
      ))}
    </section>
  );
}
