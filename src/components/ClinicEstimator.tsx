"use client";

import { useState, type FormEvent } from "react";
import { ShieldCheck, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CLINIC, TREATMENTS, formatClp } from "@/data/clinic";

export function ClinicEstimator() {
  const [selectedId, setSelectedId] = useState<string>(TREATMENTS[0].id);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [payDeposit, setPayDeposit] = useState(false);

  const selected = TREATMENTS.find((t) => t.id === selectedId) || TREATMENTS[0];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    const fd = new FormData(e.currentTarget);

    const payload = {
      nombre: String(fd.get("nombre") || "").trim(),
      rut: String(fd.get("rut") || "").trim(),
      telefono: String(fd.get("telefono") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      tratamiento: selected.name,
      consentimientoLey21719: fd.get("consent") === "on",
    };

    try {
      const res = await fetch("/api/leads/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "No pudimos registrar tu solicitud.");

      if (payDeposit) {
        const mpRes = await fetch("/api/checkout/mercadopago", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: payload.nombre,
            email: payload.email,
            tratamiento: selected.name,
          }),
        });
        const mpData = (await mpRes.json()) as { init_point?: string; error?: string };
        if (mpRes.ok && mpData.init_point) {
          window.location.href = mpData.init_point;
          return;
        }
      }

      setStatus("sent");
      setFeedback("Solicitud registrada. Nuestro equipo te confirmará horario por WhatsApp.");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Error inesperado.");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-3 lg:col-span-2">
        <p className="type-label">1. Selecciona el motivo de consulta</p>
        {TREATMENTS.map((t) => {
          const active = t.id === selected.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                active
                  ? "border-primary bg-surface-alt"
                  : "border-ghost bg-surface hover:border-ghost-strong"
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-medium text-on-surface">{t.name}</span>
                <span className="font-mono text-xs text-accent">
                  Desde {formatClp(t.estimatedFromClp)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-on-surface-variant">{t.summary}</p>
            </button>
          );
        })}
      </div>

      <Card className="lg:col-span-3">
        <p className="type-label mb-4">2. Tus datos para agendar con {CLINIC.doctor}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1.5 block text-on-surface-variant">Nombre y apellido</span>
              <input
                required
                name="nombre"
                type="text"
                placeholder="Ej: Camila Rojas"
                className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block text-on-surface-variant">RUT (sin puntos)</span>
              <input
                required
                name="rut"
                type="text"
                placeholder="12345678-9"
                className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1.5 block text-on-surface-variant">WhatsApp</span>
              <input
                required
                name="telefono"
                type="tel"
                placeholder="+56 9 1234 5678"
                className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block text-on-surface-variant">Correo electrónico</span>
              <input
                required
                name="email"
                type="email"
                placeholder="paciente@correo.cl"
                className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface"
              />
            </label>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-ghost bg-bg p-3 text-xs text-on-surface-variant">
            <input
              type="checkbox"
              checked={payDeposit}
              onChange={(e) => setPayDeposit(e.target.checked)}
              className="mt-0.5"
            />
            <span>
              <strong className="text-on-surface">
                Asegurar cupo inmediato con abono de {formatClp(CLINIC.abonoMontoClp)}
              </strong>{" "}
              (descontable de tu evaluación o tratamiento vía Mercado Pago).
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-outline">
            <input required name="consent" type="checkbox" className="mt-0.5" />
            <span>
              Autorizo el tratamiento de mis datos de contacto para gestionar mi cita clínica conforme
              a la Ley 21.719 y Ley 20.584.
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button type="submit" disabled={status === "submitting"}>
              <CalendarCheck className="h-4 w-4" />
              {status === "submitting"
                ? "Procesando..."
                : payDeposit
                  ? `Reservar y abonar ${formatClp(CLINIC.abonoMontoClp)}`
                  : "Solicitar evaluación"}
            </Button>
            <span className="inline-flex items-center gap-1.5 text-xs text-outline">
              <ShieldCheck className="h-4 w-4 text-primary" /> Ficha protegida en Clinyx
            </span>
          </div>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`text-sm ${status === "error" ? "text-red-500" : "text-primary"}`}
            >
              {feedback}
            </p>
          )}
        </form>
      </Card>
    </div>
  );
}
