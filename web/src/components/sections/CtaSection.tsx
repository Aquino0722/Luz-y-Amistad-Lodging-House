import { FadeIn } from '@/components/ui/FadeIn';
import { commonNamespace } from '@/i18n/namespaces/common';

const locale = 'es' as const;

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[var(--color-leaf-900)] px-[var(--spacing-xl)] py-[var(--spacing-4xl)] lg:py-[var(--spacing-5xl)]"
    >
      <div className="relative z-[var(--z-surface)] mx-auto max-w-[var(--container-content)] text-center">
        <FadeIn>
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-300)] uppercase">
            {commonNamespace[locale]['ctaSection.eyebrow']}
          </p>
          <h2
            id="cta-heading"
            className="mb-[var(--spacing-lg)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-canvas)] lg:text-[var(--text-5xl)]"
          >
            {commonNamespace[locale]['ctaSection.heading']}
          </h2>
          <p className="mb-[var(--spacing-xl)] text-[var(--text-lg)] leading-[1.6] text-[var(--color-canvas)] opacity-80">
            {commonNamespace[locale]['ctaSection.body']}
          </p>
          <a
            href="#reservas"
            className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-canvas)] px-[var(--spacing-xl)] py-[var(--spacing-sm)] font-body text-base font-[var(--font-weight-semibold)] text-[var(--color-leaf-900)] transition-transform duration-[var(--duration-instant)] hover:bg-[var(--color-leaf-100)] active:scale-[0.97]"
          >
            {commonNamespace[locale]['ctaSection.button']}
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
