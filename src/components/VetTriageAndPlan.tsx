"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, HeartPulse } from "lucide-react";
import { SITE } from "@/lib/site";

type Species = "perro" | "gato";
type Stage = "cachorro" | "adulto" | "senior";

const SYMPTOMS = [
  { id: "urgente", label: "Vómitos reiterados, decaimiento severo o dificultad respiratoria", level: "Urgencia inmediata (acudir hoy)" },
  { id: "moderado", label: "Cojera, otitis, picazón persistente o falta de apetito 24h", level: "Consulta prioritaria (< 24 horas)" },
  { id: "preventivo", label: "Vacunas al día, desparasitación, microchip o chequeo anual", level: "Control preventivo programado" },
] as const;

const PLANS: Record<Species, Record<Stage, { price: number; items: string[] }>> = {
  perro: {
    cachorro: {
      price: 21900,
      items: ["Calendario completo Óctuple + Antirrábica", "Microchip + inscripción Registro Nacional", "Recordatorio automático de refuerzos por WhatsApp"],
    },
    adulto: {
      price: 19900,
      items: ["Consultas generales ilimitadas", "Vacuna anual + desparasitación interna/externa", "20% descuento en urgencias 24/7 y cirugía"],
    },
    senior: {
      price: 26900,
      items: ["Chequeo geriátrico semestral + perfil renal/hepático", "Control cardiológico preventivo anual", "Atención preferencial sin espera y ficha digital"],
    },
  },
  gato: {
    cachorro: {
      price: 19900,
      items: ["Triple Felina + Leucemia + Test retroviral", "Box exclusivo Cat-Friendly libre de estrés", "Recordatorio automático de vacunas por WhatsApp"],
    },
    adulto: {
      price: 18900,
      items: ["Consultas en sala exclusiva para felinos", "Vacunación anual + desparasitación trimestral", "20% descuento en exámenes y urgencias 24/7"],
    },
    senior: {
      price: 24900,
      items: ["Perfil renal y presión arterial semestral", "Seguimiento nutricional y articular felino", "Prioridad en hospitalización diferenciada"],
    },
  },
};

function formatClp(n: number) {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);
}

export function VetTriageAndPlan() {
  const [species, setSpecies] = useState<Species>("perro");
  const [stage, setStage] = useState<Stage>("adulto");
  const [symptomId, setSymptomId] = useState<string>("preventivo");

  const symptom = SYMPTOMS.find((s) => s.id === symptomId) ?? SYMPTOMS[2];
  const plan = PLANS[species][stage];

  const waHref = SITE.whatsappHref(
    `Hola NorteVet, tengo un ${species} (${stage}). Motivo: "${symptom.label}" (${symptom.level}). Me interesa el plan preventivo (${formatClp(plan.price)}/mes) o agendar hora.`
  );

  return (
    <div className="grid gap-8 rounded-2xl border border-ghost-strong bg-bg p-6 sm:p-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="type-label mb-2.5">1. Especie</p>
            <div className="grid grid-cols-2 gap-2">
              {(["perro", "gato"] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpecies(sp)}
                  className={`h-11 cursor-pointer rounded-xl border text-sm font-medium capitalize transition-colors ${
                    species === sp
                      ? "border-primary bg-primary text-on-primary"
                      : "border-ghost-strong bg-surface text-on-surface hover:border-primary"
                  }`}
                >
                  {sp === "perro" ? "Perro" : "Gato (Cat-Friendly)"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="type-label mb-2.5">2. Etapa de vida</p>
            <div className="grid grid-cols-3 gap-2">
              {(["cachorro", "adulto", "senior"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStage(st)}
                  className={`h-11 cursor-pointer rounded-xl border text-xs font-medium capitalize transition-colors ${
                    stage === st
                      ? "border-primary bg-primary text-on-primary"
                      : "border-ghost-strong bg-surface text-on-surface hover:border-primary"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className="type-label mb-2.5">3. Triaje rápido de motivo</p>
          <div className="space-y-2.5">
            {SYMPTOMS.map((s) => {
              const active = s.id === symptom.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSymptomId(s.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                    active
                      ? "border-primary bg-surface text-on-surface"
                      : "border-ghost bg-bg text-on-surface-variant hover:border-ghost-strong"
                  }`}
                >
                  <span className="text-sm">{s.label}</span>
                  <span className="shrink-0 rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                    {s.id === "urgente" ? "24/7" : s.id === "moderado" ? "Prioritario" : "Preventivo"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-ghost bg-surface p-6 lg:col-span-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
            {symptom.id === "urgente" ? <AlertCircle className="h-4 w-4" /> : <HeartPulse className="h-4 w-4" />}
            {symptom.level}
          </div>

          <div className="mt-4 border-b border-ghost pb-4">
            <p className="text-xs text-on-surface-variant">
              Plan Preventivo sugerido ({species} {stage})
            </p>
            <p className="mt-1 font-display text-3xl font-semibold text-on-surface">
              {formatClp(plan.price)} <span className="text-sm font-normal text-outline">/ mes</span>
            </p>
          </div>

          <ul className="mt-5 space-y-2.5 text-sm text-on-surface-variant">
            {plan.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-ghost pt-5">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            {symptom.id === "urgente" ? "Avisar llegada de urgencia por WhatsApp" : "Activar plan o agendar hora"}
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#agendar"
            className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-ghost-strong bg-bg px-4 text-sm font-medium text-on-surface hover:bg-raised"
          >
            Reservar consulta online →
          </a>
        </div>
      </div>
    </div>
  );
}
