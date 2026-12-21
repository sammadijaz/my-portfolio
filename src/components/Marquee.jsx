import { useRef } from 'react';
import { Observer, calm, gsap, useGSAP } from '../motion';
import Icon from './Icon';

/** An endless band of words. Scrolling speeds it up and sets its direction. */
export default function Marquee({ items, reverse = false, icon = 'star', className = 'text-white bg-black', iconClassName = '' }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (calm) return undefined;
    const track = ref.current.firstElementChild;
    const loop = gsap.to(track, { xPercent: -50, duration: track.offsetWidth / 200, ease: 'none', repeat: -1 });
    loop.totalTime(loop.duration() * 500).timeScale(reverse ? -1 : 1); // Room to run backwards
    const observer = Observer.create({
      onChangeY({ deltaY }) {
        const way = (deltaY < 0) !== reverse ? -1 : 1;
        gsap.timeline({ defaults: { ease: 'none' } })
          .to(loop, { timeScale: way * 6.25, duration: 0.2, overwrite: true })
          .to(loop, { timeScale: way, duration: 1 }, '+=0.3');
      },
    });
    // No work while the band is off screen.
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { observer.enable(); loop.play(); } else { observer.disable(); loop.pause(); } });
    seen.observe(ref.current);
    return () => { seen.disconnect(); observer.kill(); };
  }, { dependencies: [reverse] });

  const group = (hidden) => (
    <div className="flex shrink-0 min-w-screen justify-around" aria-hidden={hidden}>
      {items.map((text, i) => (
        <span key={i} className="flex items-center px-16 gap-x-32">{text} <Icon name={icon} className={iconClassName} /></span>
      ))}
    </div>
  );
  return (
    <div ref={ref} className={`overflow-hidden w-full h-20 md:h-[100px] flex items-center marquee-text-responsive font-light uppercase whitespace-nowrap ${className}`}>
      <div className="flex w-max will-change-transform">{group(false)}{group(true)}</div>
    </div>
  );
}
