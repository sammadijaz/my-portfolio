import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';
import BackHome from '../components/BackHome';
import Cta from '../components/Cta';
import Marquee from '../components/Marquee';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data';

const stats = [[`${projects.length}+`, 'Projects'], ['15+', 'Technologies'], ['100%', 'Satisfaction']];

export default function ProjectsPage() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.timeline()
      .from('.head', { y: '50vh', duration: 1, ease: 'circ.out' })
      .from('.back', { x: -50, opacity: 0, duration: 0.6, ease: 'power2.out' }, '<+0.3')
      .from('.stat', { y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, '<+0.2');
    gsap.utils.toArray('.card').forEach((card, i) => gsap.from(card, { y: 100, opacity: 0, duration: 0.8, delay: (i % 3) * 0.1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%' } }));
  }, { scope: ref });
  return (
    <main ref={ref} className="relative min-h-screen overflow-hidden">
      <BackHome className="text-black/60 hover:text-black" />
      <div className="head pt-24 pb-8">
        <p className="px-10 mb-8 text-sm font-light tracking-[0.5rem] text-black/60 uppercase">Featured Work</p>
        <h1 className="px-10 uppercase banner-text-responsive leading-none">All Projects</h1>
        <p className="px-10 py-12 mt-8 text-xl font-light uppercase border-t-2 border-black/20 text-end text-black/80 md:text-2xl lg:text-3xl">
          A collection of projects that showcase my skills in<br />full-stack development, design, and problem-solving.
        </p>
      </div>
      <dl className="flex flex-wrap justify-center gap-8 px-10 py-8 text-center border-y border-black/10 md:gap-16">
        {stats.map(([number, label]) => (
          <div key={label} className="stat flex flex-col-reverse">
            <dt className="mt-2 text-sm tracking-widest uppercase text-black/60">{label}</dt>
            <dd className="text-4xl font-light md:text-5xl">{number}</dd>
          </div>
        ))}
      </dl>
      <div className="grid grid-cols-1 gap-8 px-6 py-16 md:px-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => <div key={p.id} className="card"><ProjectCard project={p} index={i} /></div>)}
      </div>
      <div className="px-10 py-20 text-center text-white bg-black">
        <h2 className="mb-8 text-3xl font-light uppercase md:text-5xl lg:text-6xl">Have a project in mind?</h2>
        <p className="max-w-4xl mx-auto mb-12 text-lg font-light text-white/60 md:text-xl">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.</p>
        <Cta to="/contact" icon="right" dark>Get In Touch</Cta>
      </div>
      <Marquee items={Array(4).fill('View My Work')} className="text-black border-t border-black/20" iconClassName="text-gold" />
    </main>
  );
}
