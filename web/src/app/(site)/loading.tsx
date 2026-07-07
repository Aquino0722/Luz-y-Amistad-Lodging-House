export default function SiteLoading() {
  return (
    <div className="flex flex-1 items-center justify-center" role="status" aria-live="polite">
      <span className="sr-only">Cargando...</span>
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-divider border-t-accent" />
    </div>
  );
}
