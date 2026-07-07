'use client';

import { useEffect } from 'react';

export default function SiteError({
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
    <div className="flex flex-1 flex-col items-center justify-center px-md py-2xl text-center">
      <h2 className="font-display text-3xl text-fg-strong">Algo salió mal</h2>
      <p className="mt-md max-w-md text-fg-body">
        Hubo un error inesperado. Intenta recargar la página.
      </p>
      <button
        onClick={reset}
        className="mt-lg rounded-md bg-cta-primary-bg px-md py-sm text-cta-primary-fg transition-colors hover:bg-leaf-700"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}
