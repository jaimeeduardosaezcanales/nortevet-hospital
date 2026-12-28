"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, Phone } from "lucide-react";
import { Campo } from "@/components/piezas/Campo";
import { Nota } from "@/components/piezas/Nota";
import { Opciones } from "@/components/piezas/Opciones";
import { EQUIPO } from "@/data/equipo";
import { CATEGORIAS, SERVICIOS, servicioPorId } from "@/data/servicios";
import { ABONO_CLP, SITE } from "@/data/sitio";
import { ESPECIES, ETAPAS, type Especie } from "@/data/tipos";
import { cuposDelDia, proximosDias } from "@/lib/cupos";
import { erroresPorCampo, PASOS } from "@/lib/esquemas";
import { duracion, fechaLarga, formatoClp } from "@/lib/formato";
import { formatearRutAlEscribir } from "@/lib/rut";
import { formatearMovil } from "@/lib/telefono";
import { useHoy } from "@/lib/useHoy";
import { enlaceWhatsapp } from "@/lib/whatsapp";
import { borradorInicial, guardarBorrador, guardarComprobante, type Borrador } from "./borrador";

const TITULOS = ["Atención", "Mascota", "Día y hora", "Tus datos", "Comprobante"];
const PASO_DE: Record<string, number> = {
  especie: 0,
  servicioId: 0,
  mascota: 1,
  sexo: 1,
  etapa: 1,
  peso: 1,
  raza: 1,
  motivo: 1,
  fecha: 2,
  hora: 2,
  profesionalId: 2,
};

const PRIORIDAD = [
  { id: "verde", label: "Puede esperar", detalle: "Elijo el día" },
  { id: "amarillo", label: "Ojalá hoy", detalle: "Primera hora libre" },
  { id: "rojo", label: "Es grave", detalle: "No puede esperar" },
] as const;
type Prioridad = (typeof PRIORIDAD)[number]["id"];

const HABITUALES: Record<Especie, string[]> = {
  perro: ["consulta-general", "vacuna-octuple", "vacuna-antirrabica", "control-senior"],
  gato: ["consulta-felina", "vacuna-triple-felina", "vacuna-antirrabica", "control-senior"],
};

/** Espera a estar en el navegador: el formulario depende de la hora y de lo guardado en la pestaña. */
export function Reserva() {
  const hoy = useHoy();
  const q = useSearchParams();
  if (!hoy) return <Esqueleto />;
  return <Formulario key={q.toString()} q={q} />;
}

export function Esqueleto() {
  return (
    <div role="status" className="min-h-[70dvh] animate-pulse pt-10">
      <span className="sr-only">Cargando la agenda</span>
      <div className="h-2 bg-border" />
      <div className="mt-12 h-12 max-w-md rounded-md bg-border" />
      <div className="mt-8 h-64 max-w-2xl rounded-lg bg-border/60" />
    </div>
  );
}

function Formulario({ q }: { q: URLSearchParams }) {
  const router = useRouter();
  const [d, setD] = useState<Borrador>(() => borradorInicial(q));
  const [prioridad, setPrioridad] = useState<Prioridad>(() => {
    const u = q.get("urgencia");
    return u === "rojo" || u === "naranja" ? "rojo" : u === "amarillo" ? "amarillo" : "verde";
  });
  const [paso, setPaso] = useState(() => (servicioPorId(q.get("servicio")) && d.especie && d.servicioId && prioridad !== "rojo" ? 1 : 0));
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  const [fallo, setFallo] = useState("");
  /** Reserva ya aceptada cuyo pago no se pudo abrir: no se vuelve a reservar. */
  const [lista, setLista] = useState("");
  const [trampa, setTrampa] = useState("");
  const [ahora] = useState(() => new Date());
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeraVez = useRef(true);

  useEffect(() => guardarBorrador(d), [d]);
  useEffect(() => {
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    titulo.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [paso]);

  const servicio = servicioPorId(d.servicioId);

  function poner(cambio: Partial<Borrador>) {
    setD((b) => ({ ...b, ...cambio }));
    setErrores((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !(k in cambio))));
  }

  function mostrarErrores(e: Record<string, string>) {
    setErrores(e);
    const primero = Object.keys(e)[0];
    requestAnimationFrame(() => {
      const control = document.getElementById(primero) ?? document.querySelector<HTMLElement>(`[name="${primero}"]`);
      control?.focus();
      control?.scrollIntoView({ block: "center" });
    });
  }

  function validar() {
    const r = PASOS[paso].safeParse(d);
    if (r.success) return true;
    mostrarErrores(erroresPorCampo(r.error));
    return false;
  }

  function avanzar(e: React.FormEvent) {
    e.preventDefault();
    if (enviando || !validar()) return;
    if (paso === 0 && prioridad === "amarillo" && !d.fecha) {
      const dia = proximosDias(ahora).find((x) => x.libres > 0);
      if (dia) poner({ fecha: dia.fecha, hora: cuposDelDia(dia.fecha, ahora).find((c) => c.libre)!.hora });
    }
    if (paso < 3) setPaso(paso + 1);
    else void enviar();
  }

  async function enviar() {
    setEnviando(true);
    setFallo("");
    try {
      const r = await fetch("/api/leads/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo: "reserva", ...d, website: trampa }),
      });
      const j = (await r.json()) as { ok: boolean; codigo: string; modo: "demo" | "real"; error?: string; errores?: Record<string, string> };
      if (!j.ok) {
        const campo = Object.keys(j.errores ?? {})[0];
        if (campo) {
          setPaso(PASO_DE[campo] ?? 3);
          mostrarErrores(j.errores!);
        }
        setFallo(j.error ?? "No pudimos registrar la reserva.");
        return setEnviando(false);
      }
      guardarComprobante({
        codigo: j.codigo,
        modo: j.modo,
        servicioId: d.servicioId,
        mascota: d.mascota.trim(),
        fecha: d.fecha,
        hora: d.hora,
        profesionalId: d.profesionalId,
      });
      if (d.abono) await pagar(j.codigo);
      else router.push(`/agendar/confirmacion?codigo=${j.codigo}`);
    } catch {
      setFallo("Se cortó la conexión. Tus datos siguen aquí: vuelve a intentarlo.");
      setEnviando(false);
    }
  }

  async function pagar(codigo: string) {
    setEnviando(true);
    setFallo("");
    try {
      const r = await fetch("/api/checkout/mercadopago", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo, servicioId: d.servicioId }),
      });
      const j = (await r.json()) as { ok: boolean; modo?: string; url?: string };
      if (j.ok && j.url) {
        if (j.modo === "real") window.location.assign(j.url);
        else router.push(j.url);
        return;
      }
    } catch {}
    setLista(codigo);
    setEnviando(false);
  }

  if (lista)
    return (
      <div role="alert" className="mx-auto max-w-xl py-20">
        <h1 className="titulo-l">Tu hora quedó reservada, pero el pago no se abrió</h1>
        <p className="mt-4 text-lg text-on-surface-variant">
          El código es <span className="font-mono text-on-surface">{lista}</span>. El abono es opcional.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" disabled={enviando} onClick={() => pagar(lista)} className="boton boton-primario">
            Intentar el pago de nuevo
          </button>
          <Link href={`/agendar/confirmacion?codigo=${lista}`} className="boton boton-linea">
            Seguir sin abono
          </Link>
        </div>
      </div>
    );

  const grave = paso === 0 && prioridad === "rojo";

  return (
    <div className="pt-8 pb-20 lg:pt-12">
      <Progreso paso={paso} />
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <form onSubmit={avanzar} noValidate className="lg:col-span-7">
          <h1 ref={titulo} tabIndex={-1} className="titulo-l outline-none">
            {["¿Qué necesita tu mascota?", "Cuéntanos de tu mascota", "Elige día y hora", "¿Con quién confirmamos?"][paso]}
          </h1>

          <div key={paso} className="aparecer mt-8 space-y-7">
            {paso === 0 && (
              <>
                <Opciones
                  legend="Especie"
                  name="especie"
                  opciones={ESPECIES}
                  valor={d.especie as Especie | ""}
                  onChange={(especie) => poner({ especie, servicioId: servicio?.especies.includes(especie) ? d.servicioId : "" })}
                  columnas="grid-cols-2"
                  error={errores.especie}
                />
                <Opciones
                  legend="¿Qué tan pronto lo necesitas?"
                  name="prioridad"
                  opciones={[...PRIORIDAD]}
                  valor={prioridad}
                  onChange={setPrioridad}
                  columnas="sm:grid-cols-3"
                />
                {grave ? (
                  <div role="alert" className="rounded-lg border-2 border-urgent bg-urgent-surface p-6">
                    <p className="titulo-m font-display font-medium">No reserves: ven ahora</p>
                    <p className="mt-2">Las urgencias se atienden sin hora, las 24 horas. Llama en el camino.</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a href={`tel:${SITE.telefono}`} className="boton boton-urgente">
                        <Phone className="h-5 w-5" aria-hidden="true" /> Llamar ahora
                      </a>
                      <Link href="/urgencias#aviso" className="boton boton-linea">
                        Avisar que voy
                      </Link>
                    </div>
                  </div>
                ) : (
                  d.especie && (
                    <ElegirServicio
                      especie={d.especie as Especie}
                      valor={d.servicioId}
                      onChange={(servicioId) => poner({ servicioId })}
                      error={errores.servicioId}
                    />
                  )
                )}
              </>
            )}

            {paso === 1 && (
              <>
                <Campo
                  id="mascota"
                  label="Nombre"
                  autoComplete="off"
                  value={d.mascota}
                  onChange={(e) => poner({ mascota: e.target.value })}
                  error={errores.mascota}
                />
                <Opciones
                  legend="Sexo"
                  name="sexo"
                  opciones={[
                    { id: "hembra", label: "Hembra" },
                    { id: "macho", label: "Macho" },
                  ]}
                  valor={d.sexo}
                  onChange={(sexo) => poner({ sexo })}
                  columnas="grid-cols-2"
                  error={errores.sexo}
                />
                <Opciones
                  legend="Edad"
                  name="etapa"
                  opciones={ETAPAS.map((e) => ({ id: e.id as string, label: e.label(d.especie as Especie), detalle: e.rango }))}
                  valor={d.etapa}
                  onChange={(etapa) => poner({ etapa })}
                  columnas="grid-cols-3"
                  error={errores.etapa}
                />
                <div className="grid gap-7 sm:grid-cols-2">
                  <Campo
                    id="peso"
                    label="Peso en kilos (opcional)"
                    inputMode="decimal"
                    placeholder="12,5"
                    value={d.peso}
                    onChange={(e) => poner({ peso: e.target.value })}
                    error={errores.peso}
                  />
                  <Campo id="raza" label="Raza (opcional)" value={d.raza} onChange={(e) => poner({ raza: e.target.value })} error={errores.raza} />
                </div>
                <Campo id="motivo" label="Motivo de la visita" ayuda="Desde cuándo, qué cambió y si toma remedios." error={errores.motivo}>
                  {(p) => <textarea {...p} rows={4} maxLength={500} value={d.motivo} onChange={(e) => poner({ motivo: e.target.value })} />}
                </Campo>
              </>
            )}

            {paso === 2 && <ElegirHora d={d} poner={poner} errores={errores} ahora={ahora} />}

            {paso === 3 && (
              <>
                <Campo
                  id="nombre"
                  label="Nombre y apellido"
                  autoComplete="name"
                  value={d.nombre}
                  onChange={(e) => poner({ nombre: e.target.value })}
                  error={errores.nombre}
                />
                <div className="grid gap-7 sm:grid-cols-2">
                  <Campo
                    id="rut"
                    label="RUT"
                    autoComplete="off"
                    placeholder="12.345.678-5"
                    value={d.rut}
                    onChange={(e) => poner({ rut: formatearRutAlEscribir(e.target.value) })}
                    error={errores.rut}
                  />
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
                </div>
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
                <input
                  type="text"
                  name="website"
                  value={trampa}
                  onChange={(e) => setTrampa(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px"
                />
                <label className="flex items-start gap-4 rounded-lg border border-border-strong bg-surface p-5">
                  <input
                    type="checkbox"
                    checked={d.abono}
                    onChange={(e) => poner({ abono: e.target.checked })}
                    className="mt-1 h-5 w-5 shrink-0 accent-primary"
                  />
                  <span>
                    <span className="block font-semibold">Asegurar la hora con {formatoClp(ABONO_CLP)} (opcional)</span>
                    <span className="mt-1 block text-on-surface-variant">
                      Se paga en Mercado Pago y se descuenta de la atención. Puedes cambiar la hora o pedir la devolución completa hasta 24 horas
                      antes.
                    </span>
                  </span>
                </label>
                <div>
                  <label className="flex items-start gap-4">
                    <input
                      id="consentimiento"
                      type="checkbox"
                      checked={d.consentimiento}
                      onChange={(e) => poner({ consentimiento: e.target.checked })}
                      aria-invalid={Boolean(errores.consentimiento)}
                      aria-describedby={errores.consentimiento ? "consentimiento-error" : undefined}
                      className="mt-1 h-5 w-5 shrink-0 accent-primary"
                    />
                    <span>
                      Autorizo a {SITE.name} a usar estos datos solo para gestionar esta atención, según la Ley 21.719. Puedo pedir verlos,
                      corregirlos o borrarlos en {SITE.correo}.
                    </span>
                  </label>
                  {errores.consentimiento && (
                    <p id="consentimiento-error" className="mt-2 text-sm font-medium text-accent">
                      {errores.consentimiento}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          {fallo && (
            <Nota rol="alert" clase="mt-7">
              {fallo}{" "}
              <a href={enlaceWhatsapp("Hola NorteVet, no pude terminar mi reserva en la web.")} target="_blank" rel="noreferrer" className="enlace">
                Reservar por WhatsApp
              </a>
            </Nota>
          )}

          {!grave && (
            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
              {paso > 0 ? (
                <button type="button" onClick={() => setPaso(paso - 1)} disabled={enviando} className="boton boton-linea">
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Volver
                </button>
              ) : (
                <span />
              )}
              <button type="submit" disabled={enviando} className="boton boton-primario min-h-14 sm:px-8">
                {enviando ? (
                  <>
                    <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Reservando
                  </>
                ) : paso === 3 ? (
                  d.abono ? (
                    "Reservar y pagar abono"
                  ) : (
                    "Confirmar reserva"
                  )
                ) : (
                  <>
                    Continuar <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </form>

        <Resumen d={d} irA={setPaso} paso={paso} />
      </div>
    </div>
  );
}

/** El degradado de la portada marca cuánto falta. */
const AVANCE = ["bg-primary", "bg-gato", "bg-pardo", "bg-medio", "bg-perro"];

export function Progreso({ paso }: { paso: number }) {
  return (
    <div className="no-imprimir">
      <ol aria-label="Avance de la reserva" className="grid grid-cols-5 gap-1.5 sm:gap-3">
        {TITULOS.map((t, i) => (
          <li key={t} aria-current={i === paso ? "step" : undefined}>
            <span aria-hidden="true" className={`block h-2 rounded-full transition-colors ${i <= paso ? AVANCE[i] : "bg-border"}`} />
            <span className={`mt-2 hidden items-center gap-1.5 text-sm sm:flex ${i === paso ? "font-semibold text-primary" : "text-outline"}`}>
              {i < paso && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
              {t}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm font-semibold text-primary sm:hidden">
        Paso {paso + 1} de {TITULOS.length}: {TITULOS[paso].toLowerCase()}
      </p>
    </div>
  );
}

function ElegirServicio({ especie, valor, onChange, error }: { especie: Especie; valor: string; onChange: (id: string) => void; error?: string }) {
  const disponibles = SERVICIOS.filter((s) => s.modo === "agenda" && s.especies.includes(especie));
  const habituales = HABITUALES[especie].map((id) => servicioPorId(id)!);
  const enLista = habituales.some((s) => s.id === valor);
  return (
    <div className="space-y-5">
      <Opciones
        legend="Atención"
        name="servicioId"
        opciones={habituales.map((s) => ({ id: s.id, label: s.nombre, detalle: `desde ${formatoClp(s.desde)}` }))}
        valor={valor}
        onChange={onChange}
        columnas="sm:grid-cols-2"
        error={error}
      />
      <Campo id="otra-atencion" label="Otra atención">
        {(p) => (
          <select {...p} value={enLista ? "" : valor} onChange={(e) => onChange(e.target.value)}>
            <option value="">Ver el resto de las atenciones</option>
            {CATEGORIAS.map((c) => {
              const suyos = disponibles.filter((s) => s.categoria === c.id && !habituales.includes(s));
              return (
                suyos.length > 0 && (
                  <optgroup key={c.id} label={c.label}>
                    {suyos.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.nombre}, desde {formatoClp(s.desde)}
                      </option>
                    ))}
                  </optgroup>
                )
              );
            })}
          </select>
        )}
      </Campo>
    </div>
  );
}

function ElegirHora({
  d,
  poner,
  errores,
  ahora,
}: {
  d: Borrador;
  poner: (c: Partial<Borrador>) => void;
  errores: Record<string, string>;
  ahora: Date;
}) {
  const dias = proximosDias(ahora);
  const cupos = d.fecha ? cuposDelDia(d.fecha, ahora) : [];
  const corto = (f: string, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("es-CL", { ...o, timeZone: "UTC" }).format(new Date(`${f}T12:00:00Z`)).replace(".", "");
  const bloques = [
    { nombre: "Mañana", horas: cupos.filter((c) => c.hora < "13:00") },
    { nombre: "Tarde", horas: cupos.filter((c) => c.hora >= "13:00") },
  ].filter((b) => b.horas.length);

  return (
    <>
      <fieldset>
        <legend className="mb-2 font-semibold">Día</legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {dias.map((x) => (
            <label key={x.fecha} className="relative">
              <input
                type="radio"
                name="fecha"
                value={x.fecha}
                checked={d.fecha === x.fecha}
                disabled={x.libres === 0}
                onChange={() => poner({ fecha: x.fecha, hora: "" })}
                className="absolute inset-0 h-full w-full opacity-0"
              />
              <span className="opcion min-h-18 flex-col leading-tight">
                <span className="text-sm">{corto(x.fecha, { weekday: "short" })}</span>
                <span className="text-lg font-semibold">{Number(x.fecha.slice(8))}</span>
                <span className="text-xs">{corto(x.fecha, { month: "short" })}</span>
              </span>
              <span className="sr-only">{x.libres === 0 ? "sin horas" : `${x.libres} horas libres`}</span>
            </label>
          ))}
        </div>
        {errores.fecha && <p className="mt-2 text-sm font-medium text-accent">{errores.fecha}</p>}
      </fieldset>

      {d.fecha && (
        <fieldset>
          <legend className="font-semibold">Hora, {fechaLarga(d.fecha)}</legend>
          {bloques.map((b) => (
            <div key={b.nombre} className="mt-4">
              <p className="mb-2 text-sm text-on-surface-variant">{b.nombre}</p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {b.horas.map((c) => (
                  <label key={c.hora} className="relative">
                    <input
                      type="radio"
                      name="hora"
                      value={c.hora}
                      checked={d.hora === c.hora}
                      disabled={!c.libre}
                      onChange={() => poner({ hora: c.hora })}
                      className="absolute inset-0 h-full w-full opacity-0"
                    />
                    <span className="opcion px-1 font-mono text-[0.95rem]">{c.hora}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          {errores.hora && <p className="mt-3 text-sm font-medium text-accent">{errores.hora}</p>}
        </fieldset>
      )}

      <Campo id="profesionalId" label="Profesional" error={errores.profesionalId}>
        {(p) => (
          <select {...p} value={d.profesionalId} onChange={(e) => poner({ profesionalId: e.target.value })}>
            <option value="">Primer médico disponible</option>
            {EQUIPO.filter((x) => x.agenda).map((x) => (
              <option key={x.id} value={x.id}>
                {x.nombre}, {x.area.toLowerCase()}
              </option>
            ))}
          </select>
        )}
      </Campo>
      <p className="text-on-surface-variant">
        ¿No puede esperar a una hora?{" "}
        <Link href="/urgencias" className="enlace">
          Urgencias atiende las 24 horas
        </Link>
      </p>
    </>
  );
}

function Resumen({ d, irA, paso }: { d: Borrador; irA: (p: number) => void; paso: number }) {
  const s = servicioPorId(d.servicioId);
  const filas = [
    { paso: 0, que: "Atención", valor: s?.nombre },
    { paso: 1, que: "Mascota", valor: d.mascota && d.sexo ? d.mascota : "" },
    { paso: 2, que: "Día y hora", valor: d.fecha && d.hora ? `${fechaLarga(d.fecha)}, ${d.hora}` : "" },
  ];
  return (
    <aside aria-label="Resumen de la reserva" className="lg:col-span-5">
      <div className="rounded-lg bg-surface p-6 sm:p-8 lg:sticky lg:top-32">
        <h2 className="titulo-m">Tu reserva</h2>
        <ul className="mt-4">
          {filas.map((f) => (
            <li key={f.que} className="flex min-h-14 items-center justify-between gap-4 border-t border-border py-2">
              <div>
                <p className="text-sm text-outline">{f.que}</p>
                <p className={f.valor ? "font-semibold first-letter:uppercase" : "text-outline"}>{f.valor || "Por elegir"}</p>
              </div>
              {f.valor && f.paso < paso && (
                <button type="button" onClick={() => irA(f.paso)} className="enlace min-h-11 px-1">
                  Cambiar<span className="sr-only"> {f.que.toLowerCase()}</span>
                </button>
              )}
            </li>
          ))}
          <li className="flex items-end justify-between gap-4 border-t border-border-strong pt-4">
            <p>
              Valor desde
              {s && <span className="block text-sm text-outline">{duracion(s.duracionMin)}</span>}
            </p>
            <p className="titulo-m font-display font-medium">{s ? formatoClp(s.desde) : "$0"}</p>
          </li>
        </ul>
        {s && (
          <p className="mt-5 border-t border-border pt-4 text-on-surface-variant">
            <span className="font-semibold text-on-surface">Antes de venir. </span>
            {s.preparacion}
          </p>
        )}
        <p className="mt-4 text-sm text-outline">Agenda de demostración: las horas ocupadas son simuladas.</p>
      </div>
    </aside>
  );
}
