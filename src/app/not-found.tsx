import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-[70dvh] flex-col items-center justify-center text-center">
      <p className="type-label">404</p>
      <h1 className="type-h2 mt-3 text-on-surface">Página no encontrada</h1>
      <p className="mt-3 max-w-md text-sm text-on-surface-variant">
        La ruta que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-on-primary"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
