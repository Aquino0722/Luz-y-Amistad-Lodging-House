import Image from 'next/image';
import { FadeIn } from '@/components/ui/FadeIn';
import { heroNamespace } from '@/i18n/namespaces/hero';
import { slots } from '@/media/manifest';

const locale = 'es' as const;

export function IntroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] py-[var(--spacing-4xl)] lg:py-[var(--spacing-5xl)]"
    >
      <div className="mx-auto grid max-w-[var(--container-wide)] gap-[var(--spacing-3xl)] lg:grid-cols-2 lg:items-center lg:gap-[var(--spacing-4xl)]">
        <FadeIn className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]">
          <Image
            src={slots['hero.poster'].src}
            alt={slots['hero.poster'].altKey}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </FadeIn>

        <FadeIn delay={120}>
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {heroNamespace[locale]['intro.eyebrow']}
          </p>
          <h2
            id="intro-heading"
            className="mb-[var(--spacing-xl)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]"
          >
            {heroNamespace[locale]['intro.heading']}
          </h2>
          <p className="mb-[var(--spacing-md)] text-[var(--text-base)] leading-[1.7] text-[var(--color-fg-body)]">
            {heroNamespace[locale]['intro.body1']}
          </p>
          <p className="text-[var(--text-base)] leading-[1.7] text-[var(--color-fg-body)]">
            {heroNamespace[locale]['intro.body2']}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
