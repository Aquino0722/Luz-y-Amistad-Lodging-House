import { Navigation } from '@/components/navigation/Navigation';
import { Footer } from '@/components/sections/Footer';
import { commonNamespace } from '@/i18n/namespaces/common';

const locale = 'es' as const;

const navLinks = [
  { label: commonNamespace[locale]['nav.packages'], href: '#paquetes' },
  { label: commonNamespace[locale]['nav.experiences'], href: '#experiencias' },
  { label: commonNamespace[locale]['nav.gallery'], href: '#galeria' },
  { label: commonNamespace[locale]['nav.contact'], href: '#contacto' },
];

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-col">
      <Navigation
        brandName="Luz y Amistad"
        brandSub="VALLE SAGRADO · PERÚ"
        links={navLinks}
        ctaLabel={commonNamespace[locale]['cta.reserve']}
      />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
