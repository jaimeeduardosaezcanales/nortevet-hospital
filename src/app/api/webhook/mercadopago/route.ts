import { createHmac, timingSafeEqual } from "node:crypto";
import { consultarPago } from "../../../../lib/mercadopago.ts";
import { falla } from "../../../../lib/peticion.ts";

function firmaValida(firma: string, requestId: string, dataId: string, secreto: string) {
  const { ts, v1 } = Object.fromEntries(firma.split(",").map((kv) => kv.trim().split("=", 2))) as { ts?: string; v1?: string };
  if (!ts || !v1) return false;
  const esperado = Buffer.from(
    createHmac("sha256", secreto).update(`id:${dataId.toLowerCase()};request-id:${requestId};ts:${ts};`).digest("hex"),
  );
  const recibido = Buffer.from(v1);
  return esperado.length === recibido.length && timingSafeEqual(esperado, recibido);
}

export async function POST(req: Request) {
  const secreto = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  if (!secreto) return falla(503, "Avisos de pago sin configurar.");

  const dataId = new URL(req.url).searchParams.get("data.id") ?? "";
  if (!firmaValida(req.headers.get("x-signature") ?? "", req.headers.get("x-request-id") ?? "", dataId, secreto))
    return falla(401, "Firma inválida.");

  // Sin base de datos propia: el estado queda en el registro, con el código y sin datos del tutor.
  const pago = await consultarPago(dataId);
  if (pago) console.info("Abono", pago.external_reference, pago.status);
  return Response.json({ received: true });
}
