import Image from 'next/image';
import type { MediaSlot } from '@/media/manifest';

interface ExperienceCardProps {
  eyebrow: string;
  heading: string;
  body: string;
  guide: string;
  imageSlot: MediaSlot;
}

export function ExperienceCard({
  eyebrow,
  heading,
  body,
  guide,
  imageSlot,
}: ExperienceCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative mb-[var(--spacing-md)] aspect-[3/2] overflow-hidden rounded-[var(--radius-lg)]">
        <Image
          src={imageSlot.src}
          alt={imageSlot.altKey}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.02]"
        />
      </div>

      <p className="mb-[var(--spacing-2xs)] font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
        {eyebrow}
      </p>

      <h3 className="mb-[var(--spacing-sm)] font-display text-[var(--text-2xl)] font-[var(--font-weight-display)] leading-[1.35] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
        {heading}
      </h3>

      <p className="mb-[var(--spacing-sm)] flex-1 text-[var(--text-sm)] leading-[1.7] text-[var(--color-fg-body)]">
        {body}
      </p>

      <p className="font-mono text-xs text-[var(--color-fg-muted)]">{guide}</p>
    </article>
  );
}
