"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="shell flex min-h-[70dvh] flex-col items-center justify-center text-center">
      <p className="type-label">Error inesperado</p>
      <h1 className="type-h2 mt-3 text-on-surface">Ocurrió un problema al cargar esta vista</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-on-primary cursor-pointer"
      >
        Reintentar
      </button>
    </main>
  );
}
