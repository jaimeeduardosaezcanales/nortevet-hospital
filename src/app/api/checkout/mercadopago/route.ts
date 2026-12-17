import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "Mercado Pago no está configurado en este entorno." },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as { nombre?: string; email?: string; tratamiento?: string };
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
    const amount = Number(process.env.NEXT_PUBLIC_ABONO_MONTO_CLP || 15000);

    const mpRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: [
          {
            title: `Abono reserva — ${body.tratamiento || "Evaluación Clínica"}`,
            quantity: 1,
            currency_id: "CLP",
            unit_price: amount,
          },
        ],
        payer: {
          name: body.nombre || undefined,
          email: body.email || undefined,
        },
        back_urls: {
          success: `${siteUrl}/?reserva=confirmada`,
          failure: `${siteUrl}/?reserva=fallida`,
          pending: `${siteUrl}/?reserva=pendiente`,
        },
        auto_return: "approved",
        notification_url: `${siteUrl}/api/webhook/mercadopago`,
      }),
    });

    const data = (await mpRes.json()) as { init_point?: string };
    if (!mpRes.ok || !data.init_point) {
      return NextResponse.json({ error: "No se pudo crear la preferencia de pago." }, { status: 502 });
    }

    return NextResponse.json({ init_point: data.init_point });
  } catch {
    return NextResponse.json({ error: "Error creando el abono." }, { status: 400 });
  }
}
