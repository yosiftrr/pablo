import { useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import AudioPlayerDock from './components/AudioPlayerDock';
import HeroSection from './components/HeroSection';
import ErasTimeline from './components/ErasTimeline';
import StoryStatement from './components/StoryStatement';
import VenturesStage from './components/VenturesStage';
import AccordionGallery from './components/AccordionGallery';
import PolaroidMarquee from './components/PolaroidMarquee';
import FooterPanel from './components/FooterPanel';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    window.__lenis = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Preloader />
      <Navbar />
      <AudioPlayerDock />
      <main>
        <HeroSection />
        <ErasTimeline />
        <StoryStatement />
        <VenturesStage />
        <AccordionGallery />
        <PolaroidMarquee />
      </main>
      <FooterPanel />
    </>
  );
}
