interface PackageCardProps {
  eyebrow: string;
  name: string;
  description: string;
  price: string;
  note: string;
  ctaLabel: string;
}

export function PackageCard({
  eyebrow,
  name,
  description,
  price,
  note,
  ctaLabel,
}: PackageCardProps) {
  return (
    <article className="flex flex-col rounded-[var(--radius-lg)] bg-[var(--color-canvas)] p-[var(--spacing-xl)] shadow-[var(--shadow-sm)] transition-shadow duration-[var(--duration-base)] hover:shadow-[var(--shadow-md)]">
      <p className="mb-[var(--spacing-xs)] font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
        {eyebrow}
      </p>

      <h3 className="mb-[var(--spacing-sm)] font-display text-[var(--text-2xl)] font-[var(--font-weight-display)] leading-[1.35] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
        {name}
      </h3>

      <p className="mb-[var(--spacing-lg)] flex-1 text-[var(--text-sm)] leading-[1.7] text-[var(--color-fg-body)]">
        {description}
      </p>

      <div className="mb-[var(--spacing-lg)]">
        <p className="font-display text-[var(--text-3xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
          {price}
        </p>
        <p className="font-mono text-xs text-[var(--color-fg-muted)]">{note}</p>
      </div>

      <a
        href="#reservas"
        className="inline-flex w-full items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-cta-primary-bg)] px-[var(--spacing-lg)] py-[var(--spacing-sm)] font-body text-sm font-[var(--font-weight-semibold)] text-[var(--color-cta-primary-fg)] transition-transform duration-[var(--duration-instant)] hover:bg-[var(--color-leaf-300)] active:scale-[0.97]"
      >
        {ctaLabel}
      </a>
    </article>
  );
}
