import { instante } from "./cupos.ts";

const utc = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
const escapar = (t: string) => t.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** RFC 5545: líneas de 75 bytes como máximo; la continuación parte con un espacio. */
function plegar(linea: string) {
  const enc = new TextEncoder();
  let salida = "";
  let largo = 0;
  for (const c of linea) {
    const n = enc.encode(c).length;
    if (largo + n > 73) {
      salida += "\r\n ";
      largo = 1;
    }
    salida += c;
    largo += n;
  }
  return salida;
}

export function crearIcs(c: {
  codigo: string;
  titulo: string;
  detalle: string;
  lugar: string;
  fecha: string;
  hora: string;
  duracionMin: number;
  creado?: Date;
}) {
  const inicio = instante(c.fecha, c.hora);
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//NorteVet//Reservas//ES",
      "BEGIN:VEVENT",
      `UID:${c.codigo}@nortevet`,
      `DTSTAMP:${utc(c.creado ?? new Date())}`,
      `DTSTART:${utc(inicio)}`,
      `DTEND:${utc(new Date(inicio.getTime() + c.duracionMin * 60_000))}`,
      `SUMMARY:${escapar(c.titulo)}`,
      `DESCRIPTION:${escapar(c.detalle)}`,
      `LOCATION:${escapar(c.lugar)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ]
      .map(plegar)
      .join("\r\n") + "\r\n"
  );
}
