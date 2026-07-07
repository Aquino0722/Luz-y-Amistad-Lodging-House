import type { Metadata } from 'next';
import { heroNamespace } from '@/i18n/namespaces/hero';
import { slots } from '@/media/manifest';
import { HeroSection } from '@/components/hero/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { ExperiencesSection } from '@/components/sections/ExperiencesSection';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { FeaturedGallerySection } from '@/components/sections/FeaturedGallerySection';
import { CtaSection } from '@/components/sections/CtaSection';

const locale = 'es' as const;

export const metadata: Metadata = {
  title: heroNamespace[locale]['hero.title'],
  description: heroNamespace[locale]['hero.subtitle'],
};

export default function HomePage() {
  return (
    <>
      <HeroSection
        eyebrow={heroNamespace[locale]['hero.eyebrow']}
        title={heroNamespace[locale]['hero.title']}
        cta={heroNamespace[locale]['hero.cta']}
        ctaAlt={heroNamespace[locale]['hero.ctaAlt']}
        droneSlot={slots['hero.drone']}
        posterSlot={slots['hero.poster']}
      />
      <IntroSection />
      <ExperiencesSection />
      <PackagesSection />
      <FeaturedGallerySection />
      <CtaSection />
    </>
  );
}
