import { aClinyx } from "../../../../lib/clinyx.ts";
import { crearCodigo } from "../../../../lib/codigo.ts";
import { cupoDisponible } from "../../../../lib/cupos.ts";
import { erroresPorCampo, INGESTA } from "../../../../lib/esquemas.ts";
import { falla, leerJson, superaLimite } from "../../../../lib/peticion.ts";

export async function POST(req: Request) {
  if (superaLimite(req)) return falla(429, "Recibimos varios intentos seguidos. Espera unos minutos o llámanos.");

  const cuerpo = await leerJson(req);
  if (!cuerpo) return falla(400, "No pudimos leer la solicitud.");

  const codigo = crearCodigo();
  // Campo trampa: una persona no lo ve. Se responde igual para no dar pistas.
  if (cuerpo.website) return Response.json({ ok: true, codigo, modo: "demo" });

  const datos = INGESTA.safeParse(cuerpo);
  if (!datos.success) return falla(400, "Revisa los datos marcados.", erroresPorCampo(datos.error));

  if (datos.data.tipo === "reserva" && !cupoDisponible(datos.data.fecha, datos.data.hora, new Date()))
    return falla(409, "Esa hora ya no está disponible.", { hora: "Esa hora ya no está disponible. Elige otra." });

  const token = process.env.CLINYX_INGEST_TOKEN;
  if (!token) return Response.json({ ok: true, codigo, modo: "demo" });

  const clinyx = (process.env.NEXT_PUBLIC_CLINYX_URL || "https://clinyxapp.studioonyx.cl").replace(/\/$/, "");
  try {
    const r = await fetch(`${clinyx}/api/leads/ingest`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "X-Tenant-Slug": process.env.CLINYX_TENANT_SLUG || "nortevet",
      },
      body: JSON.stringify(aClinyx(datos.data, codigo)),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return Response.json({ ok: true, codigo, modo: "real" });
    // Solo el estado: nunca datos del tutor en los registros.
    console.error("Clinyx rechazó la solicitud", r.status);
  } catch (e) {
    console.error("Clinyx no respondió", e instanceof Error ? e.name : "error");
  }
  return falla(502, "No pudimos registrar la solicitud. Tus datos siguen aquí: vuelve a intentarlo o escríbenos.");
}
