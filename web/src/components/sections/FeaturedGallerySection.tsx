import Image from 'next/image';
import { FadeIn } from '@/components/ui/FadeIn';
import { commonNamespace } from '@/i18n/namespaces/common';
import { slots } from '@/media/manifest';

const locale = 'es' as const;

const images = [
  {
    slot: slots['gallery.entrance'],
    sizes: '(max-width: 768px) 100vw, 60vw',
    className: 'col-span-2',
  },
  {
    slot: slots['gallery.wall-01'],
    sizes: '(max-width: 768px) 100vw, 40vw',
    className: 'col-span-1 row-span-2',
  },
  {
    slot: slots['gallery.dining'],
    sizes: '(max-width: 768px) 100vw, 40vw',
    className: 'col-span-1',
  },
];

export function FeaturedGallerySection() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-[var(--color-canvas-raised)] px-[var(--spacing-xl)] py-[var(--spacing-4xl)] lg:py-[var(--spacing-5xl)]"
    >
      <div className="mx-auto mb-[var(--spacing-3xl)] max-w-[var(--container-wide)]">
        <FadeIn>
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {commonNamespace[locale]['gallery.eyebrow']}
          </p>
          <h2
            id="gallery-heading"
            className="mb-[var(--spacing-xl)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]"
          >
            {commonNamespace[locale]['gallery.heading']}
          </h2>
        </FadeIn>
      </div>

      <div className="mx-auto max-w-[var(--container-bleed)]">
        <div className="grid grid-cols-2 gap-[var(--spacing-md)] lg:grid-cols-3">
          {images.map((img, i) => (
            <FadeIn
              key={img.slot.key}
              delay={i * 100}
              className={`relative overflow-hidden rounded-[var(--radius-lg)] ${img.className}`}
              style={{ aspectRatio: img.slot.key === 'gallery.wall-01' ? '3/4' : '16/9' }}
            >
              <Image
                src={img.slot.src}
                alt={img.slot.altKey}
                fill
                sizes={img.sizes}
                className="object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </FadeIn>
          ))}
        </div>
      </div>

      <FadeIn className="mx-auto mt-[var(--spacing-2xl)] max-w-[var(--container-content)]">
        <a
          href="#galeria"
          className="inline-flex items-center gap-[var(--spacing-xs)] font-body text-sm font-[var(--font-weight-medium)] text-[var(--color-leaf-500)] underline underline-offset-4 transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-leaf-700)]"
        >
          {commonNamespace[locale]['gallery.cta']}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </FadeIn>
    </section>
  );
}
