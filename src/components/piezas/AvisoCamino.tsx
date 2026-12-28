"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SITE } from "@/data/sitio";
import { ESPECIES, type Especie } from "@/data/tipos";
import { NIVELES, signosDe } from "@/data/triaje";
import { crearCodigo } from "@/lib/codigo";
import { formatearMovil, normalizarMovil } from "@/lib/telefono";
import { enlaceWhatsapp } from "@/lib/whatsapp";
import { Campo } from "./Campo";
import { Opciones } from "./Opciones";

const MINUTOS = [
  { id: "10", label: "10 min" },
  { id: "20", label: "20 min" },
  { id: "30", label: "30 min" },
  { id: "60", label: "1 hora" },
];

export function AvisoCamino() {
  const [especie, setEspecie] = useState<Especie>("perro");
  const [signo, setSigno] = useState("");
  const [minutos, setMinutos] = useState("20");
  const [telefono, setTelefono] = useState("");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [codigo, setCodigo] = useState("");

  const signos = NIVELES.filter((n) => n.id === "rojo" || n.id === "naranja").flatMap((n) => signosDe(n, especie));

  function preparar(e: React.FormEvent) {
    e.preventDefault();
    const faltan: Record<string, string> = {};
    if (!signo) faltan.signo = "Elige lo más grave que ves.";
    if (!normalizarMovil(telefono)) faltan["aviso-telefono"] = "Revisa el número: +56 9 y ocho dígitos más.";
    setErrores(faltan);
    const primero = Object.keys(faltan)[0];
    if (primero) document.getElementById(primero)?.focus();
    else setCodigo(crearCodigo("UR"));
  }

  if (codigo) {
    const mensaje = `AVISO DE URGENCIA ${codigo}\nPaciente: ${especie}\nSigno: ${signo}\nLlego en: ${minutos} minutos\nTeléfono: ${telefono}`;
    return (
      <div role="status" className="aparecer rounded-lg border-2 border-urgent bg-surface p-6 sm:p-8">
        <p>Código de preingreso</p>
        <p className="font-mono text-3xl font-semibold sm:text-4xl">{codigo}</p>
        <p className="mt-4 text-lg">Falta un paso: envía el aviso. Al llegar, muestra este código.</p>
        <div className="mt-6 grid gap-3">
          <a href={enlaceWhatsapp(mensaje)} target="_blank" rel="noreferrer" className="boton boton-urgente min-h-14">
            <WhatsAppIcon className="h-5 w-5 fill-current" /> Enviar aviso por WhatsApp
          </a>
          <a href={`tel:${SITE.telefono}`} className="boton boton-linea">
            <Phone className="h-5 w-5" aria-hidden="true" /> Prefiero llamar
          </a>
        </div>
        <button type="button" onClick={() => setCodigo("")} className="enlace mt-3 min-h-11">
          Corregir datos
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={preparar} noValidate className="space-y-5 rounded-lg border border-border bg-surface p-6 sm:p-8">
      <Opciones
        legend="Paciente"
        name="aviso-especie"
        opciones={ESPECIES}
        valor={especie}
        onChange={(e) => {
          setEspecie(e);
          setSigno("");
        }}
        columnas="grid-cols-2"
      />
      <Campo id="signo" label="Lo más grave que ves" error={errores.signo}>
        {(p) => (
          <select {...p} value={signo} onChange={(e) => setSigno(e.target.value)}>
            <option value="">Elige un signo</option>
            {signos.map((s) => (
              <option key={s.id}>{s.texto}</option>
            ))}
            <option>Otro signo grave</option>
          </select>
        )}
      </Campo>
      <Opciones legend="¿En cuánto llegas?" name="aviso-minutos" opciones={MINUTOS} valor={minutos} onChange={setMinutos} columnas="grid-cols-2 sm:grid-cols-4" />
      <Campo
        id="aviso-telefono"
        label="Tu teléfono"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+56 9 1234 5678"
        value={telefono}
        onChange={(e) => setTelefono(formatearMovil(e.target.value))}
        error={errores["aviso-telefono"]}
      />
      <button type="submit" className="boton boton-urgente min-h-14 w-full">
        Crear aviso de llegada
      </button>
      <p className="text-sm text-on-surface-variant">Esta página no guarda estos datos: van solo en tu mensaje.</p>
    </form>
  );
}
