import Hero from '@/components/Hero';
import Brief from '@/components/Brief';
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
import WarpGrid from '@/components/WarpGrid';

export default function Home() {
  return (
    <>
      <a className="skiplink" href="#main">Skip to content</a>
      <Backdrop />
      <Intro />
      <Hero />
      <main id="main">
        <section className="band" id="skills">
          <div className="wrap">
            <Brief />
            <Skills />
          </div>
        </section>
        <Work />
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
      <WarpGrid />
    </>
  );
}
