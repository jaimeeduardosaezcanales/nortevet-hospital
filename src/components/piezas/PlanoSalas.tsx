const SALAS: { nombre: string; detalle: string; tipo: "gato" | "perro" | "comun" | "urgencia" }[] = [
  { nombre: "Hospital gatos", detalle: "Sin ladridos", tipo: "gato" },
  { nombre: "Pabellón", detalle: "Anestesia inhalatoria", tipo: "comun" },
  { nombre: "Hospital perros", detalle: "Salida a patio", tipo: "perro" },
  { nombre: "Box felino", detalle: "Luz baja y mantas", tipo: "gato" },
  { nombre: "Laboratorio e imágenes", detalle: "Resultados aquí", tipo: "comun" },
  { nombre: "Box canino", detalle: "Mesa regulable", tipo: "perro" },
  { nombre: "Espera gatos", detalle: "Repisas altas", tipo: "gato" },
  { nombre: "Urgencias 24/7", detalle: "Acceso directo, oxígeno", tipo: "urgencia" },
  { nombre: "Espera perros", detalle: "Bancas separadas", tipo: "perro" },
];

const TONO = {
  gato: "bg-gato-noche text-on-primary",
  perro: "bg-perro",
  comun: "bg-surface-alt",
  urgencia: "bg-urgent text-on-primary",
};

/** Plano esquemático: dos recorridos que nunca se cruzan. En HTML, para que se lea en celular. */
export function PlanoSalas() {
  return (
    <figure>
      <ul className="grid grid-cols-3 gap-1.5 overflow-hidden rounded-lg sm:gap-2">
        {SALAS.map((s) => (
          <li key={s.nombre} className={`flex min-h-30 flex-col justify-end p-3 sm:min-h-40 sm:p-5 ${TONO[s.tipo]}`}>
            <span className="text-sm leading-tight font-bold sm:text-lg">{s.nombre}</span>
            <span className="mt-1 text-xs leading-tight sm:text-sm">{s.detalle}</span>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="grid grid-cols-3 pt-3 text-center text-sm font-bold">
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
