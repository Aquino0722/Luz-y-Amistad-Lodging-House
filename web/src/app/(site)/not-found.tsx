import Link from 'next/link';

export default function SiteNotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-md py-2xl text-center">
      <h1 className="font-display text-5xl text-fg-strong">404</h1>
      <p className="mt-md text-lg text-fg-body">No encontramos la página que buscas.</p>
      <Link
        href="/"
        className="mt-lg rounded-md bg-cta-primary-bg px-md py-sm text-cta-primary-fg transition-colors hover:bg-leaf-700"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
