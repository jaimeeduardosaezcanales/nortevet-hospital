import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

function verifySignature(xSignature: string, xRequestId: string, dataId: string, secret: string) {
  const parts = Object.fromEntries(
    xSignature.split(",").map((kv) => {
      const [k, v] = kv.trim().split("=");
      return [k, v || ""];
    })
  );
  if (!parts.ts || !parts.v1) return false;

  const manifest = `id:${dataId};request-id:${xRequestId};ts:${parts.ts};`;
  const expected = createHmac("sha256", secret).update(manifest).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(parts.v1, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  const xSignature = req.headers.get("x-signature") || "";
  const xRequestId = req.headers.get("x-request-id") || "";
  const url = new URL(req.url);
  const dataId = url.searchParams.get("data.id") || "";

  if (secret && (!xSignature || !verifySignature(xSignature, xRequestId, dataId, secret))) {
    return NextResponse.json({ error: "Firma inválida" }, { status: 401 });
  }

  return NextResponse.json({ received: true });
}
