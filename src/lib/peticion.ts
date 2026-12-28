/* Defensas comunes de los endpoints públicos. */

const MAXIMO_BYTES = 20_000;
const VENTANA_MS = 10 * 60_000;
const INTENTOS = 8;
const visitas = new Map<string, number[]>();

/** Freno por instancia: basta para abuso casual. Con tráfico real, usar el firewall de Vercel. */
export function superaLimite(req: Request, ahora = Date.now()) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const recientes = (visitas.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  recientes.push(ahora);
  if (visitas.size > 5000) visitas.clear();
  visitas.set(ip, recientes);
  return recientes.length > INTENTOS;
}

/** null si el cuerpo no es un objeto JSON o es demasiado grande. */
export async function leerJson(req: Request): Promise<Record<string, unknown> | null> {
  const texto = await req.text();
  if (texto.length > MAXIMO_BYTES) return null;
  try {
    const datos: unknown = JSON.parse(texto);
    return datos !== null && typeof datos === "object" && !Array.isArray(datos) ? (datos as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export const falla = (status: number, error: string, errores?: Record<string, string>) =>
  Response.json({ ok: false, error, errores }, { status });
