import { ABONO_CLP } from "../data/sitio.ts";

const API = "https://api.mercadopago.com";
const TIEMPO_MS = 8000;

interface Pago {
  status?: string;
  external_reference?: string;
  transaction_amount?: number;
  currency_id?: string;
}

export async function consultarPago(id: string): Promise<Pago | null> {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token || !/^\d{1,20}$/.test(id)) return null;
  try {
    const r = await fetch(`${API}/v1/payments/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(TIEMPO_MS),
      cache: "no-store",
    });
    return r.ok ? ((await r.json()) as Pago) : null;
  } catch {
    return null;
  }
}

export type EstadoAbono = "ninguno" | "simulado" | "aprobado" | "pendiente" | "rechazado" | "sin-verificar";

/** La dirección web no prueba nada: "aprobado" solo sale de preguntarle a Mercado Pago. */
export async function estadoAbono(q: { codigo?: string; abono?: string; payment_id?: string }): Promise<EstadoAbono> {
  if (!q.abono) return "ninguno";
  if (!process.env.MERCADOPAGO_ACCESS_TOKEN) return "simulado";
  if (!q.payment_id || q.payment_id === "null") return "rechazado";
  const pago = await consultarPago(q.payment_id);
  if (!pago || pago.external_reference !== q.codigo) return "sin-verificar";
  if (pago.status === "approved")
    return pago.transaction_amount === ABONO_CLP && pago.currency_id === "CLP" ? "aprobado" : "sin-verificar";
  return pago.status === "pending" || pago.status === "in_process" ? "pendiente" : "rechazado";
}

export async function crearPreferencia(token: string, p: { codigo: string; titulo: string; siteUrl: string }): Promise<string | null> {
  const vuelta = `${p.siteUrl}/agendar/confirmacion?codigo=${p.codigo}&abono=1`;
  const r = await fetch(`${API}/checkout/preferences`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "X-Idempotency-Key": p.codigo },
    body: JSON.stringify({
      items: [{ id: p.codigo, title: p.titulo, quantity: 1, currency_id: "CLP", unit_price: ABONO_CLP }],
      external_reference: p.codigo,
      back_urls: { success: vuelta, failure: vuelta, pending: vuelta },
      auto_return: "approved",
      notification_url: `${p.siteUrl}/api/webhook/mercadopago`,
    }),
    signal: AbortSignal.timeout(TIEMPO_MS),
  });
  if (!r.ok) return null;
  const { init_point } = (await r.json()) as { init_point?: string };
  return init_point ?? null;
}
