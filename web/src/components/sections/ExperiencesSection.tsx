import { FadeIn } from '@/components/ui/FadeIn';
import { ExperienceCard } from './ExperienceCard';
import { experiencesNamespace } from '@/i18n/namespaces/experiences';
import { slots } from '@/media/manifest';

const locale = 'es' as const;

const experiences = [
  {
    eyebrow: experiencesNamespace[locale]['trek.eyebrow'],
    heading: experiencesNamespace[locale]['trek.heading'],
    body: experiencesNamespace[locale]['trek.body'],
    guide: experiencesNamespace[locale]['trek.guide'],
    imageSlot: slots['experience.trek'],
  },
  {
    eyebrow: experiencesNamespace[locale]['ceremony.eyebrow'],
    heading: experiencesNamespace[locale]['ceremony.heading'],
    body: experiencesNamespace[locale]['ceremony.body'],
    guide: experiencesNamespace[locale]['ceremony.guide'],
    imageSlot: slots['experience.ceremony'],
  },
  {
    eyebrow: experiencesNamespace[locale]['cooking.eyebrow'],
    heading: experiencesNamespace[locale]['cooking.heading'],
    body: experiencesNamespace[locale]['cooking.body'],
    guide: experiencesNamespace[locale]['cooking.guide'],
    imageSlot: slots['experience.cooking'],
  },
];

export function ExperiencesSection() {
  return (
    <section
      aria-labelledby="experiences-heading"
      className="bg-[var(--color-canvas-raised)] px-[var(--spacing-xl)] py-[var(--spacing-4xl)] lg:py-[var(--spacing-5xl)]"
    >
      <div className="mx-auto max-w-[var(--container-wide)]">
        <FadeIn className="mb-[var(--spacing-3xl)] max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {experiencesNamespace[locale]['experiences.eyebrow']}
          </p>
          <h2
            id="experiences-heading"
            className="mb-[var(--spacing-md)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]"
          >
            {experiencesNamespace[locale]['experiences.heading']}
          </h2>
          <p className="max-w-[56ch] text-[var(--text-lg)] leading-[1.6] text-[var(--color-fg-body)]">
            {experiencesNamespace[locale]['experiences.intro']}
          </p>
        </FadeIn>

        <div className="grid gap-[var(--spacing-xl)] sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.heading} delay={i * 80}>
              <ExperienceCard {...exp} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
