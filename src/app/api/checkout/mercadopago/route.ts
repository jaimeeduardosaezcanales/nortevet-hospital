import { z } from "zod";
import { servicioPorId } from "../../../../data/servicios.ts";
import { SITE } from "../../../../data/sitio.ts";
import { CODIGO_RE } from "../../../../lib/codigo.ts";
import { crearPreferencia } from "../../../../lib/mercadopago.ts";
import { falla, leerJson, superaLimite } from "../../../../lib/peticion.ts";

/* El navegador solo dice qué reserva es. El monto y el título los pone el servidor. */
const PEDIDO = z.object({
  codigo: z.string().regex(CODIGO_RE),
  servicioId: z.string().refine((id) => servicioPorId(id)?.modo === "agenda"),
});

export async function POST(req: Request) {
  if (superaLimite(req)) return falla(429, "Recibimos varios intentos seguidos. Espera unos minutos.");
  const pedido = PEDIDO.safeParse(await leerJson(req));
  if (!pedido.success) return falla(400, "No reconocemos esa reserva.");
  const { codigo, servicioId } = pedido.data;

  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) return Response.json({ ok: true, modo: "demo", url: `/agendar/confirmacion?codigo=${codigo}&abono=1` });

  try {
    const url = await crearPreferencia(token, {
      codigo,
      titulo: `Abono ${SITE.name}: ${servicioPorId(servicioId)!.nombre}`,
      siteUrl: SITE.url,
    });
    if (url) return Response.json({ ok: true, modo: "real", url });
  } catch (e) {
    console.error("Mercado Pago no respondió", e instanceof Error ? e.name : "error");
  }
  return falla(502, "Tu hora está reservada, pero no pudimos abrir el pago.");
}
