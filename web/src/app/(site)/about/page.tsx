import type { Metadata } from 'next';
import Image from 'next/image';
import { commonNamespace } from '@/i18n/namespaces/common';
import { slots } from '@/media/manifest';
import { FadeIn } from '@/components/ui/FadeIn';
import { CtaSection } from '@/components/sections/CtaSection';

const locale = 'es' as const;

export const metadata: Metadata = {
  title: `${commonNamespace[locale]['about.heading']} — Luz y Amistad`,
  description:
    'La historia de Luz y Amistad: una casa de campo en el Valle Sagrado que abrió sus puertas a viajeros que no querían irse.',
};

export default function AboutPage() {
  return (
    <>
      <header className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] pt-[calc(var(--spacing-4xl)+var(--spacing-2xl))] pb-[var(--spacing-4xl)] lg:pt-[calc(var(--spacing-5xl)+var(--spacing-2xl))] lg:pb-[var(--spacing-4xl)]">
        <FadeIn className="mx-auto max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {commonNamespace[locale]['about.eyebrow']}
          </p>
          <h1 className="font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]">
            {commonNamespace[locale]['about.heading']}
          </h1>
        </FadeIn>
      </header>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-[var(--container-wide)] px-[var(--spacing-xl)] pb-[var(--spacing-4xl)]">
          <div className="grid gap-[var(--spacing-3xl)] lg:grid-cols-2 lg:items-center lg:gap-[var(--spacing-4xl)]">
            <FadeIn className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]">
              <Image
                src={slots['about.exterior'].src}
                alt={slots['about.exterior'].altKey}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </FadeIn>

            <FadeIn delay={120}>
              <p className="mb-[var(--spacing-xl)] text-[var(--text-lg)] leading-[1.7] text-[var(--color-fg-body)]">
                {commonNamespace[locale]['about.intro']}
              </p>
              <p className="mb-[var(--spacing-md)] text-[var(--text-base)] leading-[1.7] text-[var(--color-fg-body)]">
                {commonNamespace[locale]['about.body1']}
              </p>
              <p className="mb-[var(--spacing-xl)] text-[var(--text-base)] leading-[1.7] text-[var(--color-fg-body)]">
                {commonNamespace[locale]['about.body2']}
              </p>
              <p className="font-mono text-sm text-[var(--color-fg-muted)]">
                {commonNamespace[locale]['about.ownerName']}
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas-raised)] px-[var(--spacing-xl)] py-[var(--spacing-4xl)]">
        <div className="mx-auto max-w-[var(--container-content)]">
          <FadeIn>
            <p className="mb-[var(--spacing-xl)] font-display text-[var(--text-3xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
              La casa en números
            </p>
          </FadeIn>
          <div className="grid gap-[var(--spacing-xl)] sm:grid-cols-3">
            {[
              { value: '8', label: 'Habitaciones privadas' },
              { value: '3', label: 'Experiencias guiadas' },
              { value: '20 min', label: 'De Pisac' },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 80}>
                <p className="font-display text-[var(--text-5xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
                  {stat.value}
                </p>
                <p className="mt-[var(--spacing-xs)] text-[var(--text-sm)] text-[var(--color-fg-body)]">
                  {stat.label}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
