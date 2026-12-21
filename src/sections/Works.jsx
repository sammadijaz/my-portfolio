import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../motion';
import SectionHeader from '../components/SectionHeader';
import Cta from '../components/Cta';
import Icon from '../components/Icon';
import { projects } from '../data';

const desktop = () => window.innerWidth >= 768;

export default function Works() {
  const ref = useRef(null);
  const preview = useRef(null);
  const follow = useRef(null);
  const [image, setImage] = useState(null);

  const { contextSafe } = useGSAP(() => {
    follow.current = [gsap.quickTo(preview.current, 'x', { duration: 1.5, ease: 'power3.out' }), gsap.quickTo(preview.current, 'y', { duration: 2, ease: 'power3.out' })];
    gsap.from('.project', { y: 100, opacity: 0, delay: 0.5, duration: 1, stagger: 0.3, ease: 'back.out', scrollTrigger: '.project' });
  }, { scope: ref });
  const show = contextSafe((project) => {
    if (!desktop()) return;
    if (project) setImage(project.image);
    gsap.to(preview.current, { opacity: project ? 1 : 0, scale: project ? 1 : 0.95, duration: 0.3, ease: 'power2.out' });
  });

  return (
    <section ref={ref} id="work" className="flex flex-col min-h-screen">
      <SectionHeader eyebrow="Logic meets Aesthetics, Seamlessly" title="Works" color="text-black" text="Featured projects that have been meticulously crafted with passion to drive results and impact." />
      <div className="font-light" onMouseMove={(e) => { if (!desktop()) return; follow.current[0](e.clientX + 24); follow.current[1](e.clientY + 24); }} onMouseLeave={() => show(null)}>
        {projects.map((project) => {
          const Row = project.href ? 'a' : 'div';
          return (
            <Row key={project.id} {...(project.href && { href: project.href, target: '_blank', rel: 'noopener noreferrer' })} className="project group relative isolate flex flex-col py-5" onMouseEnter={() => show(project)}>
              <div className="wipe absolute inset-0 hidden bg-black -z-10 md:block" />
              <div className="flex justify-between px-10 pb-1 transition-colors duration-500 md:group-hover:text-white">
                <h3 className="text-[26px] leading-none lg:text-[32px]">{project.name}</h3>
                {project.href && <Icon name="upRight" className="size-5 md:size-6" />}
              </div>
              <div className="w-full h-0.5 bg-black/80" />
              <div className="flex flex-wrap px-10 text-xs leading-loose uppercase transition-all duration-500 gap-x-5 md:text-sm md:group-hover:px-12 md:group-hover:text-white">
                {project.techstack.map((t) => <span key={t.id}>{t.name}</span>)}
              </div>
              <div className="relative flex items-center justify-center mx-10 mt-2 h-[400px] md:hidden">
                <img src={project.bgImage} alt="" width="900" height="900" loading="lazy" decoding="async" className="object-cover w-full h-full rounded-md brightness-50" />
                <img src={project.image} alt={`${project.name} screenshot`} width="1352" height="682" loading="lazy" decoding="async" className="absolute px-4 rounded-xl" />
              </div>
            </Row>
          );
        })}
      </div>
      <div ref={preview} aria-hidden="true" className="fixed z-40 left-0 hidden overflow-hidden border-8 border-black opacity-0 pointer-events-none w-[min(960px,60vw)] -top-1/3 md:block">
        {image && <img src={image} alt="" width="1352" height="682" className="w-full h-auto" />}
      </div>
      <div className="flex justify-center py-16"><Cta to="/projects" icon="right">View All Projects</Cta></div>
    </section>
  );
}
