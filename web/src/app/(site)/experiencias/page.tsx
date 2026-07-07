import type { Metadata } from 'next';
import Image from 'next/image';
import { commonNamespace } from '@/i18n/namespaces/common';
import { experiencesNamespace } from '@/i18n/namespaces/experiences';
import { slots } from '@/media/manifest';
import { FadeIn } from '@/components/ui/FadeIn';
import { CtaSection } from '@/components/sections/CtaSection';

const locale = 'es' as const;

const experiences = [
  {
    eyebrow: experiencesNamespace[locale]['trek.eyebrow'],
    heading: experiencesNamespace[locale]['trek.heading'],
    body: experiencesNamespace[locale]['trek.body'],
    guide: experiencesNamespace[locale]['trek.guide'],
    slot: slots['experience.trek'],
    details: [
      'Duración: 4 horas',
      'Dificultad: moderada',
      'Grupo máximo: 6 personas',
      'Idioma: español',
    ],
  },
  {
    eyebrow: experiencesNamespace[locale]['ceremony.eyebrow'],
    heading: experiencesNamespace[locale]['ceremony.heading'],
    body: experiencesNamespace[locale]['ceremony.body'],
    guide: experiencesNamespace[locale]['ceremony.guide'],
    slot: slots['experience.ceremony'],
    details: [
      'Duración: 2 horas',
      'Grupo máximo: 8 personas',
      'Sin dificultad física',
      'Idioma: español',
    ],
  },
  {
    eyebrow: experiencesNamespace[locale]['cooking.eyebrow'],
    heading: experiencesNamespace[locale]['cooking.heading'],
    body: experiencesNamespace[locale]['cooking.body'],
    guide: experiencesNamespace[locale]['cooking.guide'],
    slot: slots['experience.cooking'],
    details: [
      'Duración: 3 horas',
      'Incluye ingredientes del huerto',
      'Grupo máximo: 8 personas',
      'Idioma: español',
    ],
  },
];

export const metadata: Metadata = {
  title: `${commonNamespace[locale]['nav.experiences']} — Luz y Amistad`,
  description:
    'Experiencias guiadas por la comunidad del Valle Sagrado: caminata al amanecer, ceremonia de pago a la tierra, y cocina andina.',
};

export default function ExperiencesPage() {
  return (
    <>
      <header className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] pt-[calc(var(--spacing-4xl)+var(--spacing-2xl))] pb-[var(--spacing-4xl)] lg:pt-[calc(var(--spacing-5xl)+var(--spacing-2xl))] lg:pb-[var(--spacing-4xl)]">
        <FadeIn className="mx-auto max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {experiencesNamespace[locale]['experiences.eyebrow']}
          </p>
          <h1 className="mb-[var(--spacing-lg)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]">
            {experiencesNamespace[locale]['experiences.heading']}
          </h1>
          <p className="max-w-[56ch] text-[var(--text-lg)] leading-[1.6] text-[var(--color-fg-body)]">
            {experiencesNamespace[locale]['experiences.intro']}
          </p>
        </FadeIn>
      </header>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-[var(--container-wide)] px-[var(--spacing-xl)] pb-[var(--spacing-4xl)]">
          <div className="flex flex-col gap-[var(--spacing-4xl)]">
            {experiences.map((exp, i) => (
              <FadeIn key={exp.heading}>
                <article className={`grid gap-[var(--spacing-xl)] lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                  <div className={`relative aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)] ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <Image
                      src={exp.slot.src}
                      alt={exp.slot.altKey}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className={i % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <p className="mb-[var(--spacing-xs)] font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
                      {exp.eyebrow}
                    </p>
                    <h2 className="mb-[var(--spacing-sm)] font-display text-[var(--text-3xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-4xl)]">
                      {exp.heading}
                    </h2>
                    <p className="mb-[var(--spacing-lg)] text-[var(--text-base)] leading-[1.7] text-[var(--color-fg-body)]">
                      {exp.body}
                    </p>
                    <dl className="mb-[var(--spacing-xl)] grid grid-cols-2 gap-[var(--spacing-xs)]">
                      {exp.details.map((d) => (
                        <div key={d} className="flex items-center gap-[var(--spacing-xs)]">
                          <span aria-hidden="true" className="h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-stone-300)]" />
                          <span className="text-[var(--text-xs)] text-[var(--color-fg-body)]">{d}</span>
                        </div>
                      ))}
                    </dl>
                    <p className="font-mono text-sm text-[var(--color-fg-muted)]">{exp.guide}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
