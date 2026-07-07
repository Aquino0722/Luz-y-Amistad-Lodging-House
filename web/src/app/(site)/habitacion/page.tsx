import type { Metadata } from 'next';
import Image from 'next/image';
import { commonNamespace } from '@/i18n/namespaces/common';
import { roomsNamespace } from '@/i18n/namespaces/rooms';
import { slots } from '@/media/manifest';
import { FadeIn } from '@/components/ui/FadeIn';
import { CtaSection } from '@/components/sections/CtaSection';

const locale = 'es' as const;

const rooms = [
  {
    name: roomsNamespace[locale]['room.jungla.name'],
    desc: roomsNamespace[locale]['room.jungla.desc'],
    size: roomsNamespace[locale]['room.jungla.size'],
    capacity: roomsNamespace[locale]['room.jungla.capacity'],
    slot: slots['room.jungla'],
    amenity: commonNamespace[locale]['rooms.amenityBreakfast'],
  },
  {
    name: roomsNamespace[locale]['room.maizal.name'],
    desc: roomsNamespace[locale]['room.maizal.desc'],
    size: roomsNamespace[locale]['room.maizal.size'],
    capacity: roomsNamespace[locale]['room.maizal.capacity'],
    slot: slots['room.maizal'],
    amenity: commonNamespace[locale]['rooms.amenityGarden'],
  },
  {
    name: roomsNamespace[locale]['room.casa.name'],
    desc: roomsNamespace[locale]['room.casa.desc'],
    size: roomsNamespace[locale]['room.casa.size'],
    capacity: roomsNamespace[locale]['room.casa.capacity'],
    slot: slots['room.casa'],
    amenity: commonNamespace[locale]['rooms.amenityFireplace'],
  },
];

export const metadata: Metadata = {
  title: `${commonNamespace[locale]['rooms.eyebrow']} — Luz y Amistad`,
  description:
    'Ocho habitaciones privadas en el Valle Sagrado. Cada una con su carácter: la más cercana al jardín, la que mira al maizal, y la casa completa.',
};

export default function RoomsPage() {
  return (
    <>
      <header className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] pt-[calc(var(--spacing-4xl)+var(--spacing-2xl))] pb-[var(--spacing-4xl)] lg:pt-[calc(var(--spacing-5xl)+var(--spacing-2xl))] lg:pb-[var(--spacing-4xl)]">
        <FadeIn className="mx-auto max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {commonNamespace[locale]['rooms.eyebrow']}
          </p>
          <h1 className="mb-[var(--spacing-lg)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]">
            {commonNamespace[locale]['rooms.heading']}
          </h1>
          <p className="max-w-[56ch] text-[var(--text-lg)] leading-[1.6] text-[var(--color-fg-body)]">
            {commonNamespace[locale]['rooms.intro']}
          </p>
        </FadeIn>
      </header>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-[var(--container-wide)] px-[var(--spacing-xl)] pb-[var(--spacing-4xl)]">
          <div className="flex flex-col gap-[var(--spacing-3xl)]">
            {rooms.map((room, i) => (
              <FadeIn key={room.name}>
                <article className={`grid gap-[var(--spacing-xl)] lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <Image
                      src={room.slot.src}
                      alt={room.slot.altKey}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className={i % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <p className="mb-[var(--spacing-xs)] font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
                      {room.size} · {room.capacity}
                    </p>
                    <h2 className="mb-[var(--spacing-sm)] font-display text-[var(--text-3xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-4xl)]">
                      {room.name}
                    </h2>
                    <p className="mb-[var(--spacing-lg)] text-[var(--text-base)] leading-[1.7] text-[var(--color-fg-body)]">
                      {room.desc}
                    </p>
                    <p className="mb-[var(--spacing-xl)] flex items-center gap-[var(--spacing-xs)] font-mono text-xs text-[var(--color-fg-muted)]">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-leaf-500)]" />
                      {room.amenity}
                    </p>
                    <a
                      href="#reservas"
                      className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-[var(--color-cta-primary-bg)] px-[var(--spacing-xl)] py-[var(--spacing-sm)] font-body text-sm font-[var(--font-weight-semibold)] text-[var(--color-cta-primary-fg)] transition-transform duration-[var(--duration-instant)] hover:bg-[var(--color-leaf-300)] active:scale-[0.97]"
                    >
                      {commonNamespace[locale]['rooms.cta']}
                    </a>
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
