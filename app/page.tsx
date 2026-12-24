import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import Layers from '@/components/Layers';
import Skills from '@/components/Skills';
import Work from '@/components/Work';
import About from '@/components/About';
import Training from '@/components/Training';
import Contact from '@/components/Contact';
import Intro from '@/components/Intro';
import Reveal from '@/components/Reveal';
import Fx from '@/components/Fx';
import Backdrop from '@/components/Backdrop';
import DotReveal from '@/components/DotReveal';
import Scramble from '@/components/Scramble';
import Motion from '@/components/Motion';
import ThemeToggle from '@/components/ThemeToggle';
import { SITE, SOCIALS } from '@/lib/site';

/* Tells search engines who this page is about. */
const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Gabriel Pio M. Capistrano', alternateName: 'Gab', url: SITE, image: `${SITE}/photo.webp`, jobTitle: 'Web developer and designer', address: { '@type': 'PostalAddress', addressCountry: 'PH' }, knowsLanguage: ['en', 'fil'], sameAs: SOCIALS.map(s => s.u) };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a className="skiplink" href="#main">Skip to content</a>
      <Backdrop />
      <Intro />
      <Nav />
      <Hero />
      <main id="main">
        <Layers />
        <Work />
        <section className="band" id="skills">
          <div className="wrap">
            <Skills />
          </div>
        </section>
        <About />
        <Training />
        <Contact />
      </main>
      <footer className="band">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Gab. Designed and built with Next.js.</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
      <Reveal />
      <Fx />
      <DotReveal />
      <Scramble />
      <Motion />
      <ThemeToggle />
    </>
  );
}
