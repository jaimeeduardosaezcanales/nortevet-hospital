"use client";

/** Radios nativos con aspecto de botón: teclado y lector de pantalla incluidos. */
export function Opciones<T extends string>({
  legend,
  name,
  opciones,
  valor,
  onChange,
  columnas,
  error,
}: {
  legend: string;
  name: string;
  opciones: { id: T; label: string; detalle?: string }[];
  valor: T | "";
  onChange: (v: T) => void;
  columnas: string;
  error?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className={`grid gap-2 ${columnas}`}>
        {opciones.map((o) => (
          <label key={o.id} className="relative">
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={valor === o.id}
              onChange={() => onChange(o.id)}
              className="absolute inset-0 h-full w-full opacity-0"
            />
            <span className="opcion h-full flex-col">
              {o.label}
              {o.detalle && <span className="text-xs font-normal opacity-90">{o.detalle}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm font-medium text-accent">
          {error}
        </p>
      )}
    </fieldset>
  );
}
