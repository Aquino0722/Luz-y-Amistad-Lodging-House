import { commonNamespace } from '@/i18n/namespaces/common';

const locale = 'es' as const;

const links = [
  { label: commonNamespace[locale]['nav.packages'], href: '#paquetes' },
  { label: commonNamespace[locale]['nav.experiences'], href: '#experiencias' },
  { label: commonNamespace[locale]['nav.gallery'], href: '#galeria' },
  { label: commonNamespace[locale]['nav.contact'], href: '#contacto' },
];

export function Footer() {
  return (
    <footer
      className="bg-[var(--color-leaf-900)] px-[var(--spacing-xl)] py-[var(--spacing-3xl)]"
      role="contentinfo"
    >
      <div className="mx-auto max-w-[var(--container-wide)]">
        <div className="mb-[var(--spacing-2xl)] flex flex-col gap-[var(--spacing-xl)] lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="mb-[var(--spacing-xs)] font-display text-lg font-[var(--font-weight-display)] tracking-[var(--tracking-tight)] text-[var(--color-canvas)]">
              Luz y Amistad
            </p>
            <p className="font-mono text-[10px] tracking-[var(--tracking-extra-wide)] text-[var(--color-canvas)] opacity-50 uppercase">
              Valle Sagrado · Cusco
            </p>
          </div>

          <nav aria-label="Footer navegación">
            <ul className="flex flex-col gap-[var(--spacing-sm)] lg:flex-row lg:gap-[var(--spacing-xl)]" role="list">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-[var(--color-canvas)] opacity-70 transition-opacity duration-[var(--duration-fast)] hover:opacity-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-[var(--spacing-xs)]">
            <a
              href={`mailto:${commonNamespace[locale]['footer.email']}`}
              className="font-body text-sm text-[var(--color-canvas)] opacity-70 transition-opacity duration-[var(--duration-fast)] hover:opacity-100"
            >
              {commonNamespace[locale]['footer.email']}
            </a>
            <a
              href={`tel:${commonNamespace[locale]['footer.phone'].replace(/\s/g, '')}`}
              className="font-body text-sm text-[var(--color-canvas)] opacity-70 transition-opacity duration-[var(--duration-fast)] hover:opacity-100"
            >
              {commonNamespace[locale]['footer.phone']}
            </a>
          </div>
        </div>

        <div className="border-t border-[var(--color-canvas)] border-opacity-10 pt-[var(--spacing-xl)]">
          <p className="font-mono text-xs text-[var(--color-canvas)] opacity-30">
            {commonNamespace[locale]['footer.builtWith']}
          </p>
        </div>
      </div>
    </footer>
  );
}
