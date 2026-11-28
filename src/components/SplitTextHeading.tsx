import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function SplitTextHeading({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  delay = 0,
}: SplitTextHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const wordEls = el.querySelectorAll<HTMLElement>('.split-word-inner');
    if (wordEls.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(wordEls, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          wordEls,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            delay,
            ease: 'power3.out',
          }
        );
      } else {
        gsap.fromTo(
          wordEls,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [text, immediate, delay]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={`text-balance ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.06em]">
            <span className="split-word-inner inline-block will-change-transform">
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
