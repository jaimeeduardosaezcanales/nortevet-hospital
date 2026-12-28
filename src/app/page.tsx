import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowRight, CalendarCheck, MapPin, Syringe } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MessageBuilder } from "@/components/MessageBuilder";
import { CLINIC, FAQ, FIRST_VISIT, HOURS, TREATMENTS, formatClp } from "@/data/clinic";
import { SITE } from "@/lib/site";

const HIGHLIGHTS = [
  { icon: CalendarCheck, label: "Hora por WhatsApp" },
  { icon: Syringe, label: "Vacunas al día" },
  { icon: MapPin, label: `En ${SITE.city}` },
];

export default function ClinicHomePage() {
  // La foto se suelta en public/hero.webp; sin ella el inicio queda solo con el texto.
  const hasPhoto = existsSync(join(process.cwd(), "public", "hero.webp"));

  return (
    <>
      <p className="bg-on-surface px-5 py-2.5 text-center text-sm text-bg">
        Sitio de muestra de Studio Onyx. La clínica, el equipo y los valores son ficticios.
      </p>
      <Navbar ctaLabel="Pedir hora" ctaHref="#mensaje" />
      <main>
        <section className="overflow-hidden border-b border-ghost bg-hero">
          <div className="shell pt-8 sm:pt-12">
            <p aria-hidden="true" className="hero-word">
              VETERINARIA
            </p>
            {hasPhoto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/hero.webp"
                alt="Perro y gato echados juntos"
                width={1536}
                height={1024}
                className="relative mx-auto -mt-[7vw] w-full max-w-4xl"
              />
            )}
            <div className="relative flex flex-col gap-8 py-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="type-h2 text-on-surface">Todo lo que tu mascota necesita</h1>
                <p className="mt-3 max-w-md text-on-surface-variant">
                  Consultas, vacunas y cirugías para perros y gatos en {SITE.city}.
                </p>
                <a
                  href="#mensaje"
                  className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-on-surface px-7 font-semibold text-bg transition-opacity hover:opacity-85"
                >
                  Pedir hora <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <ul className="grid grid-cols-3 divide-x divide-ghost-strong text-center text-sm font-semibold text-on-surface">
                {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex flex-col items-center gap-2 px-3 sm:px-7">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-b border-ghost bg-bg py-12 sm:py-16">
          <div className="shell max-w-2xl">
            <MessageBuilder />
          </div>
        </section>

        <section id="servicios" className="section-pad bg-bg">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2 className="type-h2 text-on-surface">Servicios y valores</h2>
              <p className="mt-4 max-w-md text-on-surface-variant">
                Sabes cuánto cuesta antes de venir. Si hace falta algo más, te avisamos el valor primero.
              </p>
            </div>
            <ul className="border-t border-ghost-strong">
              {TREATMENTS.map((t) => (
                <li
                  key={t.id}
                  className="flex flex-col gap-1 border-b border-ghost py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <div>
                    <h3 className="type-h3 text-on-surface">{t.name}</h3>
                    <p className="mt-1 text-on-surface-variant">{t.summary}</p>
                  </div>
                  <p className="shrink-0 font-semibold tabular-nums text-primary">
                    Desde {formatClp(t.estimatedFromClp)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-pad border-y border-ghost bg-surface">
          <div className="shell">
            <h2 className="type-h2 text-on-surface">Qué traer la primera vez</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {FIRST_VISIT.map((item) => (
                <li key={item.title} className="border-t border-ghost-strong pt-5">
                  <h3 className="type-h3 text-on-surface">{item.title}</h3>
                  <p className="mt-2 text-on-surface-variant">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="horario" className="section-pad bg-bg">
          <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="type-h2 text-on-surface">Horario y dirección</h2>
              <p className="mt-4 text-lg text-on-surface">{CLINIC.address}</p>
              <p className="mt-1 text-lg text-on-surface">{SITE.phoneDisplay}</p>
              <p className="mt-4 max-w-md text-on-surface-variant">
                En el sitio de tu clínica, aquí va el mapa con el botón para llegar.
              </p>
            </div>
            <dl className="border-t border-ghost-strong">
              {HOURS.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 border-b border-ghost py-4">
                  <dt className="text-on-surface">{h.days}</dt>
                  <dd className="shrink-0 font-semibold tabular-nums text-on-surface">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="preguntas" className="section-pad border-t border-ghost bg-surface">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="type-h2 text-on-surface">Preguntas frecuentes</h2>
            <div className="border-t border-ghost-strong">
              {FAQ.map((item) => (
                <details key={item.q} className="border-b border-ghost">
                  <summary className="cursor-pointer py-5 text-lg font-semibold text-on-surface">{item.q}</summary>
                  <p className="max-w-2xl pb-6 text-on-surface-variant">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
