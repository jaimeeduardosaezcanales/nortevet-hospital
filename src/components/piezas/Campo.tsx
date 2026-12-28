import type { ComponentProps, ReactNode } from "react";

/** Etiqueta, control y error enlazados. Pasa `children` para un select. */
export function Campo({
  id,
  label,
  ayuda,
  error,
  children,
  className = "",
  ...input
}: { id: string; label: string; ayuda?: string; error?: string; children?: (p: PropsControl) => ReactNode } & Omit<ComponentProps<"input">, "children">) {
  const control: PropsControl = {
    id,
    name: id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : ayuda ? `${id}-ayuda` : undefined,
    className: "campo",
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children ? children(control) : <input {...input} {...control} />}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-accent">
          {error}
        </p>
      ) : (
        ayuda && (
          <p id={`${id}-ayuda`} className="mt-1.5 text-sm text-outline">
            {ayuda}
          </p>
        )
      )}
    </div>
  );
}

export interface PropsControl {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
  className: string;
}
