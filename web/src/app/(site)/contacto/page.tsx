import type { Metadata } from 'next';
import { commonNamespace } from '@/i18n/namespaces/common';
import { FadeIn } from '@/components/ui/FadeIn';
import { ContactForm } from '@/components/ui/ContactForm';
import { CtaSection } from '@/components/sections/CtaSection';

const locale = 'es' as const;

export const metadata: Metadata = {
  title: `${commonNamespace[locale]['nav.contact']} — Luz y Amistad`,
  description:
    'Escríbenos a Luz y Amistad. Te respondemos en menos de 24 horas.',
};

export default function ContactPage() {
  return (
    <>
      <header className="bg-[var(--color-canvas)] px-[var(--spacing-xl)] pt-[calc(var(--spacing-4xl)+var(--spacing-2xl))] pb-[var(--spacing-4xl)] lg:pt-[calc(var(--spacing-5xl)+var(--spacing-2xl))] lg:pb-[var(--spacing-4xl)]">
        <FadeIn className="mx-auto max-w-[var(--container-content)]">
          <p className="mb-[var(--spacing-sm)] font-mono text-xs tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
            {commonNamespace[locale]['contact.eyebrow']}
          </p>
          <h1 className="mb-[var(--spacing-lg)] font-display text-[var(--text-4xl)] font-[var(--font-weight-display)] leading-[1.18] tracking-[var(--tracking-tight)] text-[var(--color-ink)] lg:text-[var(--text-5xl)]">
            {commonNamespace[locale]['contact.heading']}
          </h1>
          <p className="max-w-[56ch] text-[var(--text-lg)] leading-[1.6] text-[var(--color-fg-body)]">
            {commonNamespace[locale]['contact.intro']}
          </p>
        </FadeIn>
      </header>

      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-[var(--container-wide)] px-[var(--spacing-xl)] pb-[var(--spacing-4xl)]">
          <div className="grid gap-[var(--spacing-4xl)] lg:grid-cols-2">
            <FadeIn>
              <div>
                <h2 className="mb-[var(--spacing-xl)] font-display text-[var(--text-2xl)] font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-ink)]">
                  {commonNamespace[locale]['contact.infoLabel']}
                </h2>
                <dl className="flex flex-col gap-[var(--spacing-lg)]">
                  <div>
                    <dt className="mb-[var(--spacing-2xs)] font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
                      {commonNamespace[locale]['contact.addressLabel']}
                    </dt>
                    <dd className="text-[var(--text-base)] text-[var(--color-fg-body)]">
                      {commonNamespace[locale]['contact.address']}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-[var(--spacing-2xs)] font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
                      {commonNamespace[locale]['contact.emailLabel']}
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${commonNamespace[locale]['footer.email']}`}
                        className="text-[var(--text-base)] text-[var(--color-leaf-500)] underline underline-offset-4 transition-colors hover:text-[var(--color-leaf-700)]"
                      >
                        {commonNamespace[locale]['footer.email']}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-[var(--spacing-2xs)] font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-leaf-500)] uppercase">
                      {commonNamespace[locale]['contact.whatsappLabel']}
                    </dt>
                    <dd>
                      <a
                        href={`tel:${commonNamespace[locale]['footer.phone'].replace(/\s/g, '')}`}
                        className="text-[var(--text-base)] text-[var(--color-leaf-500)] underline underline-offset-4 transition-colors hover:text-[var(--color-leaf-700)]"
                      >
                        {commonNamespace[locale]['footer.phone']}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </FadeIn>

            <FadeIn delay={120}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
