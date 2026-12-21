import { useRef } from 'react';
import { gsap, useGSAP } from '../motion';

/** Text that rises in line by line when it scrolls into view. */
export default function TextLines({ text, className }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(ref.current.children, { y: 100, opacity: 0, duration: 1, stagger: 0.3, ease: 'back.out', scrollTrigger: ref.current });
  }, []);
  return (
    <div ref={ref} className={className}>
      {text.split('\n').filter((l) => l.trim()).map((line) => (
        <span key={line} className="block leading-relaxed tracking-wide text-pretty">{line}</span>
      ))}
    </div>
  );
}
