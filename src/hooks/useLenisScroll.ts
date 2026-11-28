import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['book', 'trips', 'routes', 'stations', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export function useLenisScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>('book');

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const handleScroll = ({ scroll }: { scroll: number }) => {
      setScrollY(scroll);
      ScrollTrigger.update();

      const scrollOffset = scroll + 180;
      let current: SectionId = 'book';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    lenis.on('scroll', handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const target = document.getElementById(hash);
        if (target) {
          lenis.scrollTo(target, { offset: -84 });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);

    if (window.location.hash) {
      const initialHash = window.location.hash.replace('#', '');
      const initialEl = document.getElementById(initialHash);
      if (initialEl) {
        setTimeout(() => lenis.scrollTo(initialEl, { offset: -84 }), 80);
      }
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (window.location.hash !== `#${sectionId}`) {
      window.history.pushState(null, '', `#${sectionId}`);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -84 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return {
    scrollY,
    showBackToTop: scrollY > 360,
    activeSection,
    scrollToSection,
    scrollToTop,
  };
}
