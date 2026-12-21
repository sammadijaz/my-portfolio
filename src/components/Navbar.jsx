import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap, scrollTo, useGSAP } from '../motion';
import { socials } from '../data';

const sections = ['home', 'services', 'about', 'work', 'contact'];
const pages = { work: '/projects', contact: '/contact' };

export default function Navbar() {
  const root = useRef(null);
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useGSAP(() => {
    gsap.set('nav', { xPercent: 100, visibility: 'hidden' });
    menu.current = gsap.timeline({ paused: true })
      .set('nav', { visibility: 'visible' })
      .to('nav', { xPercent: 0, duration: 1, ease: 'power3.out' })
      .from('.nav-item', { autoAlpha: 0, x: -20, stagger: 0.1, duration: 0.5, ease: 'power2.out' }, '<')
      .to('.line-top', { rotate: 45, y: 3.5, duration: 0.3, ease: 'power2.inOut' }, 0)
      .to('.line-bottom', { rotate: -45, y: -3.3, duration: 0.3, ease: 'power2.inOut' }, 0);
  }, { scope: root });

  useEffect(() => { if (open) menu.current.play(); else menu.current.reverse(); }, [open]);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => { const y = window.scrollY; setVisible(y <= last || y < 10); last = y; };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);

  const go = (section) => {
    setOpen(false);
    if (pathname === '/') scrollTo(section === 'home' ? 0 : `#${section}`);
    else if (pages[section]) navigate(pages[section]);
    else navigate('/', { state: { section } });
  };

  return (
    <header ref={root}>
      <nav id="menu" aria-label="Main" className="fixed z-50 flex flex-col justify-between w-full h-full px-10 uppercase bg-black text-white/80 py-28 gap-y-10 md:w-1/2 md:left-1/2 overflow-y-auto invisible">
        <div className="flex flex-col items-start text-5xl gap-y-2 md:text-6xl lg:text-8xl">
          {sections.map((s) => (
            <button key={s} type="button" onClick={() => go(s)} className="nav-item uppercase transition-colors duration-300 hover:text-white">{s}</button>
          ))}
        </div>
        <div className="nav-item flex flex-col flex-wrap justify-between gap-8 md:flex-row font-light">
          <div>
            <p className="tracking-wider text-white/60">Email</p>
            <a href="mailto:iamsammadijaz@gmail.com" className="text-xl tracking-widest lowercase hover:text-white">iamsammadijaz@gmail.com</a>
          </div>
          <div>
            <p className="tracking-wider text-white/60">Social Media</p>
            <div className="flex flex-col flex-wrap md:flex-row gap-x-2">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm leading-loose tracking-widest transition-colors duration-300 hover:text-white">{`{ ${s.name} }`}</a>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
        className="fixed z-50 flex flex-col items-center justify-center gap-1 transition-[clip-path] duration-300 bg-black rounded-full w-14 h-14 md:w-20 md:h-20 top-4 right-10 focus-visible:[clip-path:none]!"
        style={{ clipPath: `circle(${visible || open ? 50 : 0}% at 50% 50%)` }}
      >
        <span className="line-top block w-8 h-0.5 bg-white rounded-full" />
        <span className="line-bottom block w-8 h-0.5 bg-white rounded-full" />
      </button>
    </header>
  );
}
