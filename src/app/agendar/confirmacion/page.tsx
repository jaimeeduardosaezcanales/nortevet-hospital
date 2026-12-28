import type { Metadata } from "next";
import { Comprobante } from "@/components/agendar/Comprobante";
import { estadoAbono } from "@/lib/mercadopago";

export const metadata: Metadata = { title: "Comprobante de reserva", robots: { index: false, follow: false } };

export default async function Confirmacion({ searchParams }: PageProps<"/agendar/confirmacion">) {
  const q = await searchParams;
  const uno = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const codigo = uno(q.codigo) ?? "";
  const abono = await estadoAbono({ codigo, abono: uno(q.abono), payment_id: uno(q.payment_id) });
  return (
    <div className="shell">
      <Comprobante codigo={codigo} abono={abono} />
    </div>
  );
}
