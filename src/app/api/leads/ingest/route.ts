import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const nombre = String(body.nombre || "").trim();
    const rut = String(body.rut || "").trim();
    const telefono = String(body.telefono || "").trim();
    const email = String(body.email || "").trim().toLowerCase();

    if (!nombre || !rut || !telefono || !body.consentimientoLey21719) {
      return NextResponse.json(
        { ok: false, error: "Faltan datos obligatorios o el consentimiento Ley 21.719." },
        { status: 400 }
      );
    }

    const clinyxUrl = (process.env.NEXT_PUBLIC_CLINYX_URL || "https://clinyxapp.studioonyx.cl").replace(/\/$/, "");
    const ingestToken = process.env.CLINYX_INGEST_TOKEN;
    const tenantSlug = process.env.CLINYX_TENANT_SLUG || "nortevet";

    if (ingestToken) {
      const upstream = await fetch(`${clinyxUrl}/api/leads/ingest`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ingestToken}`,
        },
        body: JSON.stringify({
          tenantSlug,
          nombre,
          rut,
          telefono,
          email: email || null,
          tratamiento: String(body.tratamiento || "Evaluación Clínica"),
          origen: "web_clinica",
          consentimientoAt: new Date().toISOString(),
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: "No fue posible sincronizar con Clinyx en este momento." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Error procesando la solicitud." }, { status: 400 });
  }
}
