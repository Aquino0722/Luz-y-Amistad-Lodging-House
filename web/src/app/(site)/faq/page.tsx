import type { Metadata } from 'next';
import { commonNamespace } from '@/i18n/namespaces/common';
import { faqNamespace } from '@/i18n/namespaces/faq';
import { FadeIn } from '@/components/ui/FadeIn';
import { FaqAccordion } from '@/components/ui/FaqAccordion';

const locale = 'es' as const;

const faqKeys = Object.keys(faqNamespace[locale]).filter((k) => k.startsWith('faq.0'));

const faqItems = faqKeys.map((k) => {
  const num = k.split('.')[1];
  return {
    question: faqNamespace[locale][`faq.${num}.question` as keyof typeof faqNamespace['es']] as string,
    answer: faqNamespace[locale][`faq.${num}.answer` as keyof typeof faqNamespace['es']] as string,
  };
});

export const metadata: Metadata = {
  title: `${commonNamespace[locale]['faq.eyebrow']} — Luz y Amistad`,
  description:
    'Preguntas frecuentes sobre Luz y Amistad: cómo llegar, altitud, cancelación, wifi, y más.',
};

export default function FaqPage() {
  return (
    <>
      <header className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] pt-[calc(var(--spacing-4xl)+var(--spacing-2xl))] pb-[var(--spacing-4xl)] lg:pt-[calc(var(--spacing-5xl)+var(--spacing-2xl))] lg:pb-[var(--spacing-4xl)]">
        <FadeIn className="mx-auto max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {commonNamespace[locale]['faq.eyebrow']}
          </p>
          <h1 className="font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]">
            {commonNamespace[locale]['faq.heading']}
          </h1>
        </FadeIn>
      </header>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-[var(--container-content)] px-[var(--spacing-xl)] pb-[var(--spacing-4xl)]">
          <FaqAccordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
