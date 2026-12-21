import { useEffect, useRef } from 'react';
import SectionHeader from '../components/SectionHeader';

const text = `I help growing brands and startups gain
an unfair advantage through premium
result driven webs/apps`;

export default function Hero() {
  const stage = useRef(null);
  useEffect(() => {
    let stop; let gone = false;
    const start = async () => {
      try {
        const { startPlanet } = await import('../planet');
        if (gone) return;
        stop = await startPlanet(stage.current);
        if (gone) stop();
      } catch (e) { console.warn('The 3D planet could not start.', e); } // The page is complete without it.
    };
    const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 200));
    const id = idle(start, { timeout: 1500 });
    return () => { gone = true; (window.cancelIdleCallback ?? clearTimeout)(id); stop?.(); };
  }, []);
  return (
    <section id="home" className="flex flex-col justify-end min-h-screen">
      <SectionHeader as="h1" eyebrow="404 No Bugs Found" title="Sammad Ijaz" text={text} color="text-black" onScroll={false} />
      <div ref={stage} aria-hidden="true" className="absolute inset-0 h-screen overflow-hidden -z-50" />
    </section>
  );
}
