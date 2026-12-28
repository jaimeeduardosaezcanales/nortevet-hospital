const SALAS: { nombre: string; detalle: string; tipo: "especie" | "comun" | "urgencia" }[] = [
  { nombre: "Hospital gatos", detalle: "Sin ladridos", tipo: "especie" },
  { nombre: "Pabellón", detalle: "Anestesia inhalatoria", tipo: "comun" },
  { nombre: "Hospital perros", detalle: "Salida a patio", tipo: "especie" },
  { nombre: "Box felino", detalle: "Luz baja y mantas", tipo: "especie" },
  { nombre: "Laboratorio e imágenes", detalle: "Resultados aquí", tipo: "comun" },
  { nombre: "Box canino", detalle: "Mesa regulable", tipo: "especie" },
  { nombre: "Espera gatos", detalle: "Repisas altas", tipo: "especie" },
  { nombre: "Urgencias 24/7", detalle: "Acceso directo, oxígeno", tipo: "urgencia" },
  { nombre: "Espera perros", detalle: "Bancas separadas", tipo: "especie" },
];

const TONO = {
  especie: "border-primary bg-surface",
  comun: "border-primary bg-surface-alt",
  urgencia: "z-10 border-urgent bg-urgent-surface",
};

/** Plano esquemático: dos recorridos que nunca se cruzan. En HTML, para que se lea en celular. */
export function PlanoSalas() {
  return (
    <figure>
      <ul className="grid grid-cols-3">
        {SALAS.map((s) => (
          <li key={s.nombre} className={`relative -mt-0.5 -ml-0.5 flex min-h-28 flex-col justify-center border-2 p-2 text-center sm:min-h-34 ${TONO[s.tipo]}`}>
            <span className={`text-sm leading-tight font-semibold sm:text-base ${s.tipo === "urgencia" ? "text-urgent" : ""}`}>{s.nombre}</span>
            <span className="mt-1 text-xs leading-tight text-on-surface-variant sm:text-sm">{s.detalle}</span>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="grid grid-cols-3 pt-3 text-center text-sm font-semibold text-primary">
        <Entrada texto="Entrada gatos" />
        <Entrada texto="Entrada urgencias" clase="text-urgent" />
        <Entrada texto="Entrada perros" />
      </div>
      <figcaption className="mt-4 text-sm text-outline">Plano esquemático, sin escala. Tres accesos independientes.</figcaption>
    </figure>
  );
}

function Entrada({ texto, clase = "" }: { texto: string; clase?: string }) {
  return (
    <span className={`flex flex-col items-center gap-1 px-1 leading-tight ${clase}`}>
      <svg viewBox="0 0 14 40" className="h-9 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 38V3M1.5 9 7 3l5.5 6" />
      </svg>
      {texto}
    </span>
  );
}
