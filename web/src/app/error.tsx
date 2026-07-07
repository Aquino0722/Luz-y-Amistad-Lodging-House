'use client';

import { useEffect } from 'react';

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col items-center justify-center bg-canvas px-md text-center">
        <h1 className="font-display text-5xl text-fg-strong">Error inesperado</h1>
        <p className="mt-md max-w-md text-fg-body">
          Algo salió mal al cargar la página. Intenta recargar.
        </p>
        <button
          onClick={reset}
          className="mt-lg rounded-md bg-cta-primary-bg px-md py-sm text-cta-primary-fg transition-colors hover:bg-leaf-700"
        >
          Intentar de nuevo
        </button>
      </body>
    </html>
  );
}
