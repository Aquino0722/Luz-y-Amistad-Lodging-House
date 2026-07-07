import Link from 'next/link';

export default function RootNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-md text-center">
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
