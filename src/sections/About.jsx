import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';
import SectionHeader from '../components/SectionHeader';
import TextLines from '../components/TextLines';

const intro = `Ex-CEO software developer with expertise in content writing, front-end, back-end development,
project management, video editing, content creation and in making brand identities.
Experienced in leading cross-functional teams🍃`;
const story = `A developer, founder, and builder with experience in startups, web development, and content creation. From product launches to full-stack builds, every project reflects a focus on clarity, function, and creativity. Skilled in JavaScript, Node.js, and GSAP, with a background in managing teams, designing brand identities, and making ideas work.
When I'm Not Coding:
🛌 I'm probably sleeping (because let's be honest, that's important)
📚 I love learning random new things, even if they have nothing to do with tech
🌍 You might find me exploring new ideas, places, or rabbit holes on the internet
🎮 Occasionally dropping into Fortnite matches or thinking five moves ahead in chess`;

export default function About() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.to(ref.current, { scale: 0.95, ease: 'power1.inOut', scrollTrigger: { trigger: ref.current, start: 'bottom 80%', end: 'bottom 20%', scrub: true } });
    gsap.fromTo('img', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 2, ease: 'power4.out', scrollTrigger: 'img' });
  }, { scope: ref });
  return (
    <section ref={ref} id="about" className="min-h-screen bg-black rounded-b-4xl">
      <SectionHeader eyebrow="Coding with purpose, Built to scale" title="About" text={intro} color="text-white" />
      <div className="flex flex-col items-center justify-center gap-16 px-10 pb-16 text-xl font-light tracking-wide lg:flex-row md:text-2xl lg:text-3xl text-white/60">
        <img src={`${import.meta.env.BASE_URL}images/pfp.webp`} alt="Sammad Ijaz's logo, a glowing semicolon" width="800" height="800" loading="lazy" decoding="async" className="w-md rounded-3xl" />
        <TextLines text={story} className="w-full" />
      </div>
    </section>
  );
}
