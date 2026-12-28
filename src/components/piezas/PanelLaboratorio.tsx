import type { PacienteDemo } from "@/data/pacientes-demo";

const numero = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 1 });

/** Cada valor se lee por su posición dentro del rango normal, no solo por color. */
export function PanelLaboratorio({ paciente }: { paciente: PacienteDemo }) {
  return (
    <table className="w-full text-left">
      <caption className="pb-4 text-left font-semibold">
        Resultado de {paciente.nombre}
        <span className="block text-sm font-normal text-outline">Ejemplo ilustrativo. La franja verde es el rango de referencia.</span>
      </caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Examen</th>
          <th scope="col">Valor</th>
          <th scope="col">Rango</th>
        </tr>
      </thead>
      <tbody>
        {paciente.laboratorio.map((l) => {
          const ancho = l.max - l.min;
          const pos = Math.min(98, Math.max(2, ((l.valor - (l.min - ancho * 0.4)) / (ancho * 1.8)) * 100));
          return (
            <tr key={l.examen} className="border-t border-border">
              <th scope="row" className="py-3.5 pr-3 font-medium">
                {l.examen}
              </th>
              <td className="py-3.5 pr-4 font-mono text-[0.95rem] whitespace-nowrap">
                {numero.format(l.valor)} <span className="text-outline">{l.unidad}</span>
              </td>
              <td className="w-2/5 py-3.5">
                <span className="sr-only">
                  Dentro del rango de {numero.format(l.min)} a {numero.format(l.max)}
                </span>
                <span aria-hidden="true" className="relative block h-2 rounded-full bg-surface-alt">
                  <span className="absolute inset-y-0 left-[22.2%] w-[55.6%] bg-primary/35" />
                  <span className="absolute -top-1 h-4 w-1 -translate-x-1/2 rounded-full bg-on-surface" style={{ left: `${pos}%` }} />
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
