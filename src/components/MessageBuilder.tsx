"use client";

import { useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const SPECIES = [
  { id: "perro", label: "Perro", text: "mi perro" },
  { id: "gato", label: "Gato", text: "mi gato" },
  { id: "otro", label: "Otro", text: "mi mascota" },
] as const;

const REASONS = [
  { id: "vacuna", label: "Vacuna o control", text: "Quiero una hora para vacuna o control." },
  { id: "enfermo", label: "No está bien", text: "No está bien y quiero una consulta." },
  { id: "cirugia", label: "Esterilización", text: "Quiero información para esterilizar." },
  { id: "urgencia", label: "Es urgente", text: "" },
] as const;

const TIMES = [
  { id: "manana", label: "Mañana", text: "Me acomoda en la mañana." },
  { id: "tarde", label: "Tarde", text: "Me acomoda en la tarde." },
] as const;

function Options<T extends { id: string; label: string }>({
  legend,
  name,
  options,
  value,
  onChange,
  className,
}: {
  legend: string;
  name: string;
  options: readonly T[];
  value: string;
  onChange: (option: T) => void;
  className: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-on-surface">{legend}</legend>
      <div className={`grid gap-2 ${className}`}>
        {options.map((option) => (
          <label key={option.id} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              checked={option.id === value}
              onChange={() => onChange(option)}
              className="peer sr-only"
            />
            <span className="flex min-h-11 items-center justify-center rounded-lg border border-ghost-strong bg-bg px-2 text-center text-sm text-on-surface transition-colors hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function MessageBuilder() {
  const [species, setSpecies] = useState<(typeof SPECIES)[number]>(SPECIES[0]);
  const [petName, setPetName] = useState("");
  const [reason, setReason] = useState<(typeof REASONS)[number]>(REASONS[0]);
  const [time, setTime] = useState<(typeof TIMES)[number]>(TIMES[0]);

  const pet = petName.trim() ? `${species.text}, ${petName.trim()}` : species.text;
  const message = `Hola ${SITE.name}. Escribo por ${pet}. ${reason.text} ${time.text}`;
  const urgent = reason.id === "urgencia";

  return (
    <div id="mensaje" className="rounded-lg border border-ghost-strong bg-surface p-5 sm:p-7">
      <h2 className="type-h3 text-on-surface">Pide tu hora por WhatsApp</h2>
      <div className="mt-5 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Options
            legend="¿Quién viene?"
            name="especie"
            options={SPECIES}
            value={species.id}
            onChange={setSpecies}
            className="grid-cols-3"
          />
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-on-surface">¿Cómo se llama?</span>
            <input
              type="text"
              value={petName}
              maxLength={30}
              autoComplete="off"
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Toby"
              className="h-11 w-full rounded-lg border border-ghost-strong bg-bg px-3.5 text-base text-on-surface placeholder:text-outline"
            />
          </label>
        </div>
        <Options
          legend="¿Qué necesita?"
          name="motivo"
          options={REASONS}
          value={reason.id}
          onChange={setReason}
          className="grid-cols-2 sm:grid-cols-4"
        />
        {!urgent && (
          <Options
            legend="¿Cuándo te acomoda?"
            name="horario"
            options={TIMES}
            value={time.id}
            onChange={setTime}
            className="grid-cols-2"
          />
        )}
      </div>

      <div aria-live="polite" className="mt-6 border-t border-ghost pt-5">
        {urgent ? (
          <div className="flex items-start gap-3">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-base text-on-surface">
              En una urgencia no escribas: llama antes de salir al{" "}
              <strong className="whitespace-nowrap">{SITE.phoneDisplay}</strong>.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-2 text-sm text-on-surface-variant">Así nos llega tu mensaje:</p>
            <p className="rounded-lg bg-raised px-4 py-3 text-base text-on-surface [overflow-wrap:anywhere]">
              {message}
            </p>
            <a
              href={SITE.whatsappHref(message)}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-on-primary transition-opacity hover:opacity-90"
            >
              Abrir en WhatsApp <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        )}
      </div>
    </div>
  );
}
