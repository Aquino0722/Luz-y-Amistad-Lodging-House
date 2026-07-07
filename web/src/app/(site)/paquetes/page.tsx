import type { Metadata } from 'next';
import { commonNamespace } from '@/i18n/namespaces/common';
import { packagesNamespace } from '@/i18n/namespaces/packages';
import { FadeIn } from '@/components/ui/FadeIn';
import { CtaSection } from '@/components/sections/CtaSection';

const locale = 'es' as const;

const packages = [
  {
    name: packagesNamespace[locale]['weekend.name'],
    desc: packagesNamespace[locale]['weekend.desc'],
    price: packagesNamespace[locale]['weekend.price'],
    note: packagesNamespace[locale]['weekend.note'],
    cta: packagesNamespace[locale]['weekend.cta'],
    inclusions: [
      '2 noches en habitación privada',
      'Caminata guiada al amanecer',
      'Cena de bienvenida',
      'Desayuno diario',
    ],
  },
  {
    name: packagesNamespace[locale]['weekInca.name'],
    desc: packagesNamespace[locale]['weekInca.desc'],
    price: packagesNamespace[locale]['weekInca.price'],
    note: packagesNamespace[locale]['weekInca.note'],
    cta: packagesNamespace[locale]['weekInca.cta'],
    inclusions: [
      '7 noches en habitación privada',
      'Todas las experiencias guiadas',
      'Cocina abierta — almuerzos y cenas',
      '1 día libre en Pisac u Ollantaytambo',
    ],
  },
  {
    name: packagesNamespace[locale]['custom.name'],
    desc: packagesNamespace[locale]['custom.desc'],
    price: packagesNamespace[locale]['custom.price'],
    note: packagesNamespace[locale]['custom.note'],
    cta: packagesNamespace[locale]['custom.cta'],
    inclusions: [
      '3 noches mínimo',
      'Experiencias a tu medida',
      'Cocina abierta o autococina',
      'Coordinación de logística',
    ],
  },
];

export const metadata: Metadata = {
  title: `${commonNamespace[locale]['nav.packages']} — Luz y Amistad`,
  description:
    'Paquetes todo incluido para el Valle Sagrado: fin de semana, semana completa, o a tu medida.',
};

export default function PackagesPage() {
  return (
    <>
      <header className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] pt-[calc(var(--spacing-4xl)+var(--spacing-2xl))] pb-[var(--spacing-4xl)] lg:pt-[calc(var(--spacing-5xl)+var(--spacing-2xl))] lg:pb-[var(--spacing-4xl)]">
        <FadeIn className="mx-auto max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {packagesNamespace[locale]['packages.eyebrow']}
          </p>
          <h1 className="mb-[var(--spacing-lg)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]">
            {packagesNamespace[locale]['packages.heading']}
          </h1>
          <p className="max-w-[56ch] text-[var(--text-lg)] leading-[1.6] text-[var(--color-fg-body)]">
            {packagesNamespace[locale]['packages.intro']}
          </p>
        </FadeIn>
      </header>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-[var(--container-wide)] px-[var(--spacing-xl)] pb-[var(--spacing-4xl)]">
          <div className="grid gap-[var(--spacing-xl)] lg:grid-cols-3">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.name} delay={i * 80}>
                <article className="flex h-full flex-col rounded-[var(--radius-lg)] bg-[var(--color-canvas-raised)] p-[var(--spacing-xl)] shadow-[var(--shadow-sm)] transition-shadow duration-[var(--duration-base)] hover:shadow-[var(--shadow-md)]">
                  <h2 className="mb-[var(--spacing-sm)] font-display text-[var(--text-2xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
                    {pkg.name}
                  </h2>
                  <p className="mb-[var(--spacing-lg)] flex-1 text-[var(--text-sm)] leading-[1.7] text-[var(--color-fg-body)]">
                    {pkg.desc}
                  </p>
                  <ul className="mb-[var(--spacing-lg)] flex flex-col gap-[var(--spacing-xs)]">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-center gap-[var(--spacing-xs)] text-[var(--text-sm)] text-[var(--color-fg-body)]">
                        <span aria-hidden="true" className="h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-leaf-500)]" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="mb-[var(--spacing-lg)]">
                    <p className="font-display text-[var(--text-3xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
                      {pkg.price}
                    </p>
                    <p className="font-mono text-xs text-[var(--color-fg-muted)]">{pkg.note}</p>
                  </div>
                  <a
                    href="#reservas"
                    className="mt-auto inline-flex w-full items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-cta-primary-bg)] px-[var(--spacing-xl)] py-[var(--spacing-sm)] font-body text-sm font-[var(--font-weight-semibold)] text-[var(--color-cta-primary-fg)] transition-transform duration-[var(--duration-instant)] hover:bg-[var(--color-leaf-300)] active:scale-[0.97]"
                  >
                    {pkg.cta}
                  </a>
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
