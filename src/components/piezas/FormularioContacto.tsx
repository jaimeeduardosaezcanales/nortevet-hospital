"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { SITE } from "@/data/sitio";
import { CONTACTO, erroresPorCampo } from "@/lib/esquemas";
import { formatearMovil } from "@/lib/telefono";
import { enlaceWhatsapp } from "@/lib/whatsapp";
import { Campo } from "./Campo";
import { Nota } from "./Nota";

const VACIO = { nombre: "", telefono: "", correo: "", mensaje: "", consentimiento: false, website: "" };

export function FormularioContacto() {
  const [d, setD] = useState(VACIO);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<"listo" | "enviando" | "demo" | "real">("listo");
  const [fallo, setFallo] = useState("");
  const poner = (c: Partial<typeof VACIO>) => {
    setD((x) => ({ ...x, ...c }));
    setErrores((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !(k in c))));
  };
  const porWhatsapp = enlaceWhatsapp(`Hola NorteVet, soy ${d.nombre || "un tutor"}. ${d.mensaje}`);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (estado === "enviando") return;
    const datos = { tipo: "contacto", ...d };
    const r = CONTACTO.safeParse(datos);
    if (!r.success) {
      const faltan = erroresPorCampo(r.error);
      setErrores(faltan);
      document.getElementById(Object.keys(faltan)[0])?.focus();
      return;
    }
    setEstado("enviando");
    setFallo("");
    try {
      const res = await fetch("/api/leads/ingest", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
      const j = (await res.json()) as { ok: boolean; modo: "demo" | "real"; error?: string; errores?: Record<string, string> };
      if (j.ok) return setEstado(j.modo);
      setErrores(j.errores ?? {});
      setFallo(j.error ?? "No pudimos enviar el mensaje.");
    } catch {
      setFallo("Se cortó la conexión. Tu mensaje sigue aquí: vuelve a intentarlo.");
    }
    setEstado("listo");
  }

  if (estado === "demo" || estado === "real")
    return (
      <div role="status" className="aparecer rounded-lg border border-border bg-surface p-6 sm:p-8">
        <p className="titulo-m font-display font-medium">{estado === "real" ? "Recibimos tu mensaje" : "Así se vería el envío"}</p>
        <p className="mt-2 text-on-surface-variant">
          {estado === "real"
            ? "Te respondemos en horario de consulta. Si es urgente, llama."
            : "Es una demostración: el mensaje no se guardó ni se envió. Si quieres hablar con Studio Onyx, usa WhatsApp."}
        </p>
        <a href={porWhatsapp} target="_blank" rel="noreferrer" className="boton boton-linea mt-5">
          Enviarlo por WhatsApp
        </a>
      </div>
    );

  return (
    <form onSubmit={enviar} noValidate className="space-y-5 rounded-lg border border-border bg-surface p-6 sm:p-8">
      <Campo
        id="nombre"
        label="Nombre y apellido"
        autoComplete="name"
        value={d.nombre}
        onChange={(e) => poner({ nombre: e.target.value })}
        error={errores.nombre}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo
          id="telefono"
          label="WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+56 9 1234 5678"
          value={d.telefono}
          onChange={(e) => poner({ telefono: formatearMovil(e.target.value) })}
          error={errores.telefono}
        />
        <Campo
          id="correo"
          label="Correo"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tutor@correo.cl"
          value={d.correo}
          onChange={(e) => poner({ correo: e.target.value })}
          error={errores.correo}
        />
      </div>
      <Campo id="mensaje" label="Tu consulta" error={errores.mensaje}>
        {(p) => <textarea {...p} rows={5} maxLength={1500} value={d.mensaje} onChange={(e) => poner({ mensaje: e.target.value })} />}
      </Campo>
      <input
        type="text"
        name="website"
        value={d.website}
        onChange={(e) => poner({ website: e.target.value })}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px"
      />
      <div>
        <label className="flex items-start gap-3">
          <input
            id="consentimiento"
            type="checkbox"
            checked={d.consentimiento}
            onChange={(e) => poner({ consentimiento: e.target.checked })}
            aria-invalid={Boolean(errores.consentimiento)}
            aria-describedby={errores.consentimiento ? "consentimiento-error" : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-primary"
          />
          <span>Autorizo a {SITE.name} a usar estos datos solo para responderme, según la Ley 21.719.</span>
        </label>
        {errores.consentimiento && (
          <p id="consentimiento-error" className="mt-2 text-sm font-medium text-accent">
            {errores.consentimiento}
          </p>
        )}
      </div>
      {fallo && (
        <Nota rol="alert">
          {fallo}{" "}
          <a href={porWhatsapp} target="_blank" rel="noreferrer" className="enlace">
            Enviarlo por WhatsApp
          </a>
        </Nota>
      )}
      <button type="submit" disabled={estado === "enviando"} className="boton boton-primario w-full">
        {estado === "enviando" && <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {estado === "enviando" ? "Enviando" : "Enviar consulta"}
      </button>
    </form>
  );
}
