import { FadeIn } from './FadeIn';

interface PageHeaderProps {
  eyebrow: string;
  heading: string;
  intro?: string;
}

export function PageHeader({ eyebrow, heading, intro }: PageHeaderProps) {
  return (
    <header className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] pt-[calc(var(--spacing-4xl)+var(--spacing-2xl))] pb-[var(--spacing-4xl)] lg:pt-[calc(var(--spacing-5xl)+var(--spacing-2xl))] lg:pb-[var(--spacing-4xl)]">
      <FadeIn className="mx-auto max-w-[var(--container-content)]">
        <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]">
          {heading}
        </h1>
        {intro && (
          <p className="mt-[var(--spacing-lg)] max-w-[56ch] text-[var(--text-lg)] leading-[1.6] text-[var(--color-fg-body)]">
            {intro}
          </p>
        )}
      </FadeIn>
    </header>
  );
}
