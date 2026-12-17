import { ArrowRight, Check, MapPin, Minus, ShieldCheck, Stethoscope } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ClinicEstimator } from "@/components/ClinicEstimator";
import { VetTriageAndPlan } from "@/components/VetTriageAndPlan";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CLINIC, TREATMENTS, formatClp } from "@/data/clinic";
import { SITE } from "@/lib/site";

const VET_COMPARISON = [
  {
    axis: "Salas de espera y estrés",
    traditional: "Perros y gatos mezclados en la misma sala",
    ours: "Salas y hospitalización separadas (certificación Cat-Friendly)",
  },
  {
    axis: "Resultados de laboratorio",
    traditional: "Derivación externa con espera de 24 a 48 horas",
    ours: "Laboratorio clínico propio con resultados en 15 minutos",
  },
  {
    axis: "Vacunas y controles",
    traditional: "Carnet de papel que se pierde o vence sin aviso",
    ours: "Ficha digital + recordatorios automáticos por WhatsApp",
  },
  {
    axis: "Urgencias nocturnas",
    traditional: "Sin triaje previo ni aviso de llegada",
    ours: "Triaje 24/7 por WhatsApp y box preparado antes de llegar",
  },
] as const;

const MARQUEE_ITEMS = [
  "URGENCIAS 24/7",
  "SALAS CAT-FRIENDLY",
  "LABORATORIO EN 15 MIN",
  "ECOGRAFÍA & RX DIGITAL",
  "AVISO DE VACUNAS WHATSAPP",
  "PLAN PREVENTIVO MENSUAL",
] as const;

export default function ClinicHomePage() {
  return (
    <>
      <Navbar ctaLabel="Agendar consulta" ctaHref="#agendar" />
      <main>
        {/* Hero Editorial de Alto Impacto */}
        <section className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden border-b border-ghost bg-gradient-to-br from-[#0d2825] via-[#133834] to-[#0a1d1b] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, rgba(167, 243, 208, 0.35), transparent 45%), radial-gradient(circle at 15% 80%, rgba(45, 212, 191, 0.25), transparent 45%)",
            }}
          />

          <div className="shell relative z-10 flex flex-1 flex-col justify-center py-20 sm:py-24">
            <div className="max-w-3xl">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-md border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                  Demo Veterinaria · Studio Onyx
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/75">
                  {CLINIC.specialty} · {SITE.city}
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                Medicina veterinaria de precisión, sin estrés y con laboratorio en 15 minutos.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
                Dirigido por {CLINIC.doctor}. Salas separadas para perros y gatos, urgencias 24/7, plan preventivo
                mensual y carnet digital con recordatorios automáticos de vacunas por WhatsApp.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#triaje"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0d2825] transition-opacity hover:opacity-90"
                >
                  Triaje rápido y plan preventivo <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE.whatsappHref(`Hola ${SITE.name}, necesito consultar por una atención veterinaria en ${SITE.city}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:bg-white/20"
                >
                  Urgencias 24/7 por WhatsApp →
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-white/15 bg-black/20 backdrop-blur-md">
            <div className="shell grid grid-cols-2 gap-6 py-5 lg:grid-cols-4">
              <div>
                <p className="font-display text-sm font-semibold text-white">Urgencias 24/7</p>
                <p className="mt-0.5 text-xs text-white/70">Triaje en menos de 5 minutos</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Salas Cat-Friendly</p>
                <p className="mt-0.5 text-xs text-white/70">Espera y hospitalización separada</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Laboratorio propio</p>
                <p className="mt-0.5 text-xs text-white/70">Exámenes de sangre en 15 min</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Carnet digital</p>
                <p className="mt-0.5 text-xs text-white/70">Recordatorio automático de vacunas</p>
              </div>
            </div>
          </div>
        </section>

        {/* Banner deslizante sutil */}
        <section className="border-b border-ghost bg-surface py-7">
          <div
            className="overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            }}
          >
            <div className="marquee-track items-center gap-12 px-6">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="shrink-0 font-display text-sm font-semibold tracking-[0.16em] text-on-surface/75">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Especialidades y Aranceles */}
        <section id="especialidades" className="section-pad bg-bg">
          <div className="shell">
            <SectionHeader
              eyebrow="Servicios y aranceles"
              title="Transparencia clínica desde el primer control"
              description="Valores claros antes de cada procedimiento, con presupuesto por escrito para hospitalización o cirugía."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TREATMENTS.map((t) => (
                <Card key={t.id} interactive className="bg-surface">
                  <span className="type-label">{t.category}</span>
                  <h3 className="type-h3 mt-3 text-on-surface">{t.name}</h3>
                  <p className="mt-2 text-sm text-on-surface-variant">{t.summary}</p>
                  <p className="mt-5 font-mono text-xs font-semibold text-primary">
                    Desde {formatClp(t.estimatedFromClp)}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contraoferta */}
        <section className="section-pad border-y border-ghost bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Por qué NorteVet"
              title="La diferencia frente a una veterinaria tradicional"
              description="Diseñado para reducir el estrés de tu mascota y darte diagnósticos en el mismo día."
            />
            <div className="overflow-hidden rounded-2xl border border-ghost-strong bg-bg">
              <div className="grid grid-cols-12 border-b border-ghost-strong bg-surface px-5 py-3.5 text-xs font-medium uppercase tracking-wider text-outline">
                <div className="col-span-4">Criterio</div>
                <div className="col-span-4">Clínica tradicional</div>
                <div className="col-span-4 text-primary">NorteVet Boutique</div>
              </div>
              <div className="divide-y divide-ghost">
                {VET_COMPARISON.map((row) => (
                  <div key={row.axis} className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:gap-4">
                    <div className="text-sm font-medium text-on-surface sm:col-span-4">{row.axis}</div>
                    <div className="flex items-start gap-2 text-xs text-on-surface-variant sm:col-span-4">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-outline" />
                      <span>{row.traditional}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs font-medium text-on-surface sm:col-span-4">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{row.ours}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pieza distintiva: Triaje + Plan Preventivo */}
        <section id="triaje" className="section-pad bg-bg">
          <div className="shell">
            <SectionHeader
              eyebrow="Triaje y plan preventivo"
              title="Evalúa prioridad de atención y calcula tu plan anual"
              description="Selecciona especie, etapa de vida y motivo de consulta para recibir orientación inmediata."
            />
            <VetTriageAndPlan />
          </div>
        </section>

        {/* Agenda */}
        <section id="agendar" className="section-pad border-y border-ghost bg-surface">
          <div className="shell">
            <SectionHeader
              eyebrow="Reserva online"
              title="Agenda tu hora veterinaria sin esperas"
              description="Confirmación y recordatorios automáticos por WhatsApp para que nunca se venza una vacuna."
            />
            <ClinicEstimator />
          </div>
        </section>

        {/* Ubicación */}
        <section id="ubicacion" className="section-pad bg-bg">
          <div className="shell grid gap-6 md:grid-cols-3">
            <Card className="bg-surface">
              <Stethoscope className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Dirección Médica</h3>
              <p className="mt-2 text-sm text-on-surface-variant">{CLINIC.doctor}</p>
            </Card>
            <Card className="bg-surface">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Hospital 24/7</h3>
              <p className="mt-2 text-sm text-on-surface-variant">
                {CLINIC.address}, {SITE.city}
              </p>
            </Card>
            <Card className="bg-surface">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h3 className="type-h3 mt-4">Historial Digital</h3>
              <p className="mt-2 text-sm text-on-surface-variant">
                Exámenes, recetas y calendario de vacunación siempre disponibles para tutores.
              </p>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
