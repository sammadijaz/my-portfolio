import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../motion';
import BackHome from '../components/BackHome';
import Icon from '../components/Icon';
import Marquee from '../components/Marquee';

const FORM = 'https://formspree.io/f/mvzwzqbv';
const fields = [
  { name: 'name', label: 'Your Name', placeholder: 'John Doe', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', placeholder: 'Project Inquiry' },
  { name: 'message', label: 'Your Message', as: 'textarea', rows: 5, placeholder: 'Tell me about your project...' },
];
const input = 'w-full bg-transparent border-b-2 border-white/30 py-4 px-2 text-white text-xl md:text-2xl font-light tracking-wide placeholder:text-white/60 focus:outline-none focus:border-gold transition-colors duration-300 resize-none';

export default function ContactFormPage() {
  const ref = useRef(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  useGSAP(() => {
    gsap.timeline()
      .from('.head', { y: '50vh', duration: 1, ease: 'circ.out' })
      .from('.back', { x: -50, opacity: 0, duration: 0.6, ease: 'power2.out' }, '<+0.2')
      .from('.field', { y: 100, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(1.7)' }, '<+0.3');
  }, { scope: ref });

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const res = await fetch(FORM, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, _subject: `Portfolio Contact: ${data.subject}` }) });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.errors?.map((x) => x.message).join(', ') || 'Your message was not sent. Please try again.');
      }
      form.reset(); setStatus('sent');
    } catch (err) { setError(err instanceof TypeError ? 'Your message was not sent. Check your connection and try again.' : err.message); setStatus('error'); }
  };

  return (
    <main ref={ref} className="relative min-h-screen text-white bg-black">
      <BackHome className="text-white/60 hover:text-white" />
      <div className="head pt-24 pb-12">
        <p className="px-10 mb-8 text-sm font-light tracking-[0.5rem] text-white/60 uppercase">Get In Touch</p>
        <h1 className="px-10 uppercase banner-text-responsive leading-none">Contact Me</h1>
        <p className="px-10 py-12 mt-8 text-xl font-light uppercase border-t-2 border-white/30 text-end text-white/80 md:text-2xl lg:text-3xl">
          Have a project in mind? Let's make it happen.<br />Fill out the form below and I'll get back to you soon.
        </p>
      </div>
      <form onSubmit={submit} className="max-w-4xl px-10 pb-20 mx-auto space-y-8">
        {fields.map(({ label, as: Field = 'input', ...props }) => (
          <label key={props.name} className="field block text-sm font-light tracking-widest uppercase text-white/60">
            {label}<Field {...props} required className={`${input} mt-2 block`} />
          </label>
        ))}
        <div className="field pt-8">
          <button type="submit" disabled={status === 'sending'} className="group flex items-center justify-center w-full gap-4 px-16 py-6 text-lg font-light tracking-widest text-black uppercase transition-colors duration-500 bg-white hover:bg-gold disabled:opacity-50 disabled:cursor-not-allowed md:w-auto">
            {status === 'sending' ? <>Sending... <Icon name="loader" className="size-6 animate-spin" /></> : <>Send Message <Icon name="send" className="size-5 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1" /></>}
          </button>
        </div>
        <p role="status" className="flex items-center gap-3 text-lg font-light">
          {status === 'sent' && <><Icon name="check" className="size-6 text-gold" />Message sent successfully! I'll get back to you soon.</>}
          {status === 'error' && <><Icon name="alert" className="size-6 shrink-0 text-red-400" />{error}</>}
        </p>
      </form>
      <Marquee items={Array(4).fill("Let's Connect")} className="text-white border-t border-white/20" />
    </main>
  );
}
