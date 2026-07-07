import { FadeIn } from '@/components/ui/FadeIn';
import { PackageCard } from './PackageCard';
import { packagesNamespace } from '@/i18n/namespaces/packages';

const locale = 'es' as const;

const packages = [
  {
    eyebrow: packagesNamespace[locale]['weekend.name'].split(' ').slice(0, 2).join(' '),
    name: packagesNamespace[locale]['weekend.name'],
    description: packagesNamespace[locale]['weekend.desc'],
    price: packagesNamespace[locale]['weekend.price'],
    note: packagesNamespace[locale]['weekend.note'],
    ctaLabel: packagesNamespace[locale]['weekend.cta'],
  },
  {
    eyebrow: packagesNamespace[locale]['weekInca.name'].split(' ').slice(0, 2).join(' '),
    name: packagesNamespace[locale]['weekInca.name'],
    description: packagesNamespace[locale]['weekInca.desc'],
    price: packagesNamespace[locale]['weekInca.price'],
    note: packagesNamespace[locale]['weekInca.note'],
    ctaLabel: packagesNamespace[locale]['weekInca.cta'],
  },
  {
    eyebrow: packagesNamespace[locale]['custom.name'],
    name: packagesNamespace[locale]['custom.name'],
    description: packagesNamespace[locale]['custom.desc'],
    price: packagesNamespace[locale]['custom.price'],
    note: packagesNamespace[locale]['custom.note'],
    ctaLabel: packagesNamespace[locale]['custom.cta'],
  },
];

export function PackagesSection() {
  return (
    <section
      aria-labelledby="packages-heading"
      className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] py-[var(--spacing-4xl)] lg:py-[var(--spacing-5xl)]"
    >
      <div className="mx-auto max-w-[var(--container-wide)]">
        <FadeIn className="mb-[var(--spacing-3xl)] max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {packagesNamespace[locale]['packages.eyebrow']}
          </p>
          <h2
            id="packages-heading"
            className="mb-[var(--spacing-md)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]"
          >
            {packagesNamespace[locale]['packages.heading']}
          </h2>
          <p className="max-w-[56ch] text-[var(--text-lg)] leading-[1.6] text-[var(--color-fg-body)]">
            {packagesNamespace[locale]['packages.intro']}
          </p>
        </FadeIn>

        <div className="grid gap-[var(--spacing-xl)] sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <FadeIn key={pkg.name} delay={i * 80}>
              <PackageCard {...pkg} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
