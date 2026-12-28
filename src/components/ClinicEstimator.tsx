"use client";

import { useState, type FormEvent } from "react";
import { ShieldCheck, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CLINIC, TREATMENTS, formatClp } from "@/data/clinic";

export function ClinicEstimator() {
  const [selectedId, setSelectedId] = useState<string>(TREATMENTS[0].id);
  const [step, setStep] = useState<"form" | "pay" | "done">("form");
  const [payDeposit, setPayDeposit] = useState(false);

  const selected = TREATMENTS.find((t) => t.id === selectedId) || TREATMENTS[0];

  // Demo: no hay envíos ni cobros, solo cambia lo que se muestra.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStep(payDeposit ? "pay" : "done");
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
              onClick={() => {
                setSelectedId(t.id);
                setStep("form");
              }}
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
        <p className="type-label mb-4">2. Reserva de ejemplo con {CLINIC.doctor}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1.5 block text-on-surface-variant">Nombre y apellido</span>
              <input
                required
                name="nombre"
                type="text"
                readOnly
                value="Paciente de ejemplo"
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
                readOnly
                value="+56 9 1234 5678"
                className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block text-on-surface-variant">Correo electrónico</span>
              <input
                required
                name="email"
                type="email"
                readOnly
                value="paciente@demo.cl"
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

          <p className="text-xs text-outline">
            Demostración: los datos son de ejemplo. No se envía, guarda ni cobra nada.
          </p>

          {step === "form" && (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button type="submit">
                <CalendarCheck className="h-4 w-4" />
                {payDeposit
                  ? `Reservar y abonar ${formatClp(CLINIC.abonoMontoClp)}`
                  : "Solicitar evaluación"}
              </Button>
              <span className="inline-flex items-center gap-1.5 text-xs text-outline">
                <ShieldCheck className="h-4 w-4 text-primary" /> Se integra con Clinyx
              </span>
            </div>
          )}

          {step === "pay" && (
            <div className="space-y-3 rounded-xl border border-primary bg-surface-alt p-4">
              <p className="type-label">Pago simulado</p>
              <p className="text-sm text-on-surface">
                Abono de {formatClp(CLINIC.abonoMontoClp)} por {selected.name}
              </p>
              <Button type="button" onClick={() => setStep("done")}>
                Simular pago aprobado
              </Button>
            </div>
          )}

          <div role="status" aria-live="polite">
            {step === "done" && (
              <div className="space-y-3 rounded-xl border border-primary bg-surface-alt p-4 text-sm text-on-surface">
                <p>
                  Así vería tu paciente la confirmación: solicitud de {selected.name} registrada
                  {payDeposit ? `, con abono de ${formatClp(CLINIC.abonoMontoClp)}` : ""}.
                </p>
                <Button type="button" onClick={() => setStep("form")}>
                  Repetir demostración
                </Button>
              </div>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}
