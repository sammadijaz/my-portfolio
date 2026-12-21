import Hero from '../sections/Hero';
import ServiceSummary from '../sections/ServiceSummary';
import Services from '../sections/Services';
import About from '../sections/About';
import Works from '../sections/Works';
import ContactSummary from '../sections/ContactSummary';
import Contact from '../sections/Contact';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ServiceSummary />
      <Services />
      <About />
      <Works />
      <ContactSummary />
      <Contact />
    </main>
  );
}
