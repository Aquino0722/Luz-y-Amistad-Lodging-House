'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { MediaSlot } from '@/media/manifest';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  cta: string;
  ctaAlt: string;
  droneSlot: MediaSlot;
  posterSlot: MediaSlot;
}

export function HeroSection({
  eyebrow,
  title,
  cta,
  ctaAlt,
  droneSlot,
  posterSlot,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    let lenis: Lenis | null = null;

    (async () => {
      const { default: Lenis } = await import('lenis');

      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });

      lenis.raf(0);
      lenis.on('scroll', ScrollTrigger.update);
    })();

    return () => {
      lenis?.destroy();
    };
  }, [shouldReduceMotion]);

  useGSAP(
    () => {
      if (!sceneRef.current || !contentRef.current || !sectionRef.current) return;

      if (!shouldReduceMotion) {
        gsap.fromTo(
          sceneRef.current,
          { scale: 1 },
          {
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          },
        );
      }

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: shouldReduceMotion ? 0 : 0.9,
          ease: 'power3.out',
          delay: 0.2,
        },
      );
    },
    { dependencies: [shouldReduceMotion], scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label={eyebrow}
      className="relative min-h-[70vh] overflow-hidden lg:min-h-[80vh]"
    >
      <div
        ref={sceneRef}
        className="absolute inset-0 z-[var(--z-scene)] will-change-transform"
        data-hero-scene
      >
        {shouldReduceMotion ? (
          <Image
            src={posterSlot.src}
            alt={posterSlot.altKey}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0">
            <Image
              src={droneSlot.src}
              alt={droneSlot.altKey}
              fill
              priority
              sizes="100vw"
              className="object-cover"
              data-hero-media
            />
          </div>
        )}
      </div>

      <div
        className="absolute inset-0 z-[var(--z-surface)]"
        style={{ background: 'var(--color-hero-overlay)' }}
        aria-hidden="true"
      />

      <div className="relative z-[var(--z-raised)] flex h-full min-h-[70vh] flex-col justify-end px-[var(--spacing-xl)] pb-[var(--spacing-3xl)] lg:min-h-[80vh]">
        <div
          ref={contentRef}
          className="mx-auto w-full max-w-[var(--container-content)] opacity-0"
          data-hero-content
        >
          <p
            className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-canvas)] opacity-80"
            aria-hidden="true"
          >
            {eyebrow}
          </p>

          <h1 className="mb-[var(--spacing-xl)] font-display text-[var(--text-5xl)] font-[var(--font-weight-display)] leading-[var(--text-5xl)] tracking-[var(--tracking-tight)] text-[var(--color-canvas)] lg:text-[var(--text-6xl)]">
            {title}
          </h1>

          <div className="flex flex-col gap-[var(--spacing-sm)] sm:flex-row">
            <a
              href="#paquetes"
              className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-cta-primary-bg)] px-[var(--spacing-lg)] py-[var(--spacing-sm)] font-body text-sm font-[var(--font-weight-semibold)] text-[var(--color-cta-primary-fg)] transition-transform duration-[var(--duration-instant)] hover:bg-[var(--color-leaf-300)] hover:scale-[0.98] active:scale-[0.97] lg:text-base"
              data-hero-cta-primary
            >
              {cta}
            </a>

            <a
              href="#experiencias"
              className="inline-flex items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-stone-300)] bg-transparent px-[var(--spacing-lg)] py-[var(--spacing-sm)] font-body text-sm font-[var(--font-weight-semibold)] text-[var(--color-canvas)] transition-all duration-[var(--duration-instant)] hover:border-[var(--color-canvas)] hover:bg-[var(--color-canvas)] hover:bg-opacity-10 active:scale-[0.97] lg:text-base"
              data-hero-cta-secondary
            >
              {ctaAlt}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
