import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { calcularPlan, PLANES } from "../src/data/planes.ts";
import { SERVICIOS } from "../src/data/servicios.ts";
import { NIVELES, signosDe } from "../src/data/triaje.ts";
import type { Especie, Etapa } from "../src/data/tipos.ts";
import { aClinyx } from "../src/lib/clinyx.ts";
import { CODIGO_RE, crearCodigo } from "../src/lib/codigo.ts";
import { cupoDisponible, cuposDelDia, instante, proximosDias } from "../src/lib/cupos.ts";
import { erroresPorCampo, INGESTA } from "../src/lib/esquemas.ts";
import { crearIcs } from "../src/lib/ics.ts";
import { formatearRutAlEscribir, validarRut } from "../src/lib/rut.ts";
import { formatearMovil, normalizarMovil } from "../src/lib/telefono.ts";

const AHORA = new Date("2026-12-28T13:00:00Z"); // lunes 10:00 en Chile

function reserva() {
  const dia = proximosDias(AHORA).find((d) => d.libres > 0)!;
  const hora = cuposDelDia(dia.fecha, AHORA).find((c) => c.libre)!.hora;
  return {
    tipo: "reserva", servicioId: "consulta-general", mascota: "Toby", especie: "perro", sexo: "macho", etapa: "adulto",
    peso: "19,4", raza: "", motivo: "Control anual", fecha: dia.fecha, hora, profesionalId: "", nombre: "Ana Prueba",
    rut: "12.345.678-5", telefono: "+56 9 1234 5678", correo: "Ana@ejemplo.cl", consentimiento: true, abono: false,
  };
}

test("RUT con Módulo 11", () => {
  assert.ok(validarRut("12.345.678-5"));
  assert.ok(!validarRut("12.345.678-9"));
  assert.equal(formatearRutAlEscribir("123456785"), "12.345.678-5");
});

test("móvil chileno", () => {
  for (const v of ["+56 9 1234 5678", "912345678", "56912345678"]) assert.equal(normalizarMovil(v), "56912345678");
  assert.equal(normalizarMovil("221234567"), null);
  assert.equal(formatearMovil("912345678"), "+56 9 1234 5678");
  assert.equal(formatearMovil("+56 9 1"), "+56 9 1");
  assert.equal(formatearMovil("+56 "), "");
});

test("hora de Chile en verano e invierno", () => {
  assert.equal(instante("2026-12-30", "10:00").toISOString(), "2026-12-30T13:00:00.000Z");
  assert.equal(instante("2026-07-01", "10:00").toISOString(), "2026-07-01T14:00:00.000Z");
});

test("cupos: 14 días, domingo cerrado, nada en el pasado y estable", () => {
  const dias = proximosDias(AHORA);
  assert.equal(dias.length, 14);
  assert.equal(dias[0].fecha, "2026-12-28");
  assert.equal(cuposDelDia("2027-01-03", AHORA).length, 0);
  assert.ok(cuposDelDia("2026-12-28", AHORA).every((c) => c.hora >= "11:00"));
  assert.deepEqual(cuposDelDia("2026-12-29", AHORA), cuposDelDia("2026-12-29", AHORA));
  assert.ok(!cupoDisponible("2027-02-01", "10:00", AHORA));
  assert.ok(!cupoDisponible("2026-12-29", "10:07", AHORA));
});

test("todos los planes ahorran y usan aranceles vigentes", () => {
  for (const e of Object.keys(PLANES) as Especie[])
    for (const t of Object.keys(PLANES[e]) as Etapa[]) {
      const p = calcularPlan(e, t);
      assert.ok(p.ahorro > 0, `${e} ${t}: ${p.ahorro}`);
      for (const d of p.detalle) assert.ok(SERVICIOS.find((s) => s.id === d.servicioId)!.especies.includes(e));
    }
});

test("datos sin ids repetidos y triaje para ambas especies", () => {
  assert.equal(new Set(SERVICIOS.map((s) => s.id)).size, SERVICIOS.length);
  for (const n of NIVELES) for (const e of ["perro", "gato"] as const) assert.ok(signosDe(n, e).length >= 3);
});

test("la reserva válida pasa y la inválida explica cada campo", () => {
  assert.ok(INGESTA.safeParse(reserva()).success);
  const mala = INGESTA.safeParse({ ...reserva(), rut: "1-1", correo: "x", consentimiento: false });
  assert.ok(!mala.success);
  assert.deepEqual(Object.keys(erroresPorCampo(mala.error)).sort(), ["consentimiento", "correo", "rut"]);
  assert.ok(!INGESTA.safeParse({ ...reserva(), servicioId: "consulta-felina" }).success);
  assert.ok(!INGESTA.safeParse({ ...reserva(), servicioId: "urgencia-diurna" }).success);
});

test("contrato con Clinyx", () => {
  const p = aClinyx(INGESTA.parse(reserva()), "NV-ABC234", AHORA);
  assert.equal(p.servicio, "Consulta general");
  assert.equal(p.telefono, "56912345678");
  assert.equal(p.correo, "ana@ejemplo.cl");
  assert.equal(p.consentimientoEl, AHORA.toISOString());
  assert.ok(p.versionConsentimiento.length <= 60);
  assert.match(p.mensaje, /NV-ABC234[\s\S]*Toby[\s\S]*12\.345\.678-5/);
});

test("código e .ics", () => {
  for (let i = 0; i < 200; i++) assert.match(crearCodigo(), CODIGO_RE);
  const ics = crearIcs({ codigo: "NV-ABC234", titulo: "Consulta, Toby", detalle: "Línea uno\n".repeat(12), lugar: "Isla Teja; Valdivia", fecha: "2026-12-30", hora: "10:00", duracionMin: 30 });
  assert.match(ics, /DTSTART:20261230T130000Z\r\n/);
  assert.match(ics, /DTEND:20261230T133000Z\r\n/);
  assert.match(ics, /SUMMARY:Consulta\\, Toby/);
  for (const l of ics.split("\r\n")) assert.ok(Buffer.byteLength(l) <= 75);
});

test("contrastes WCAG AA", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  const color = (n: string) => css.match(new RegExp(`--${n}: (#[0-9a-f]{6})`))![1];
  const luz = (h: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const razon = (a: string, b: string) => {
    const [x, y] = [luz(color(a)), luz(color(b))].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };
  const pares: [string, string, number][] = [
    ...["on-surface", "on-surface-variant", "outline", "primary", "accent", "urgent", "triage-orange", "triage-yellow", "triage-green"].flatMap(
      (t) => ["bg", "surface", "surface-alt"].map((f): [string, string, number] => [t, f, 4.5]),
    ),
    ["urgent", "urgent-surface", 4.5],
    ["on-surface", "urgent-surface", 7],
    ["on-primary", "primary", 4.5],
    ["on-deep", "primary-deep", 7],
    ["on-deep-variant", "primary-deep", 4.5],
    ["on-surface", "perro", 7],
    ["on-surface-variant", "perro-suave", 4.5],
    ["primary", "perro", 3],
    ["on-primary", "gato", 4.5],
    ["on-primary", "medio", 4.5],
    ["on-primary", "pardo", 4.5],
    ["on-deep-variant", "gato", 4.5],
    ["on-primary", "primary-hover", 4.5],
    ["perro", "primary-deep", 4.5],
    ["on-primary", "urgent", 4.5],
    ["border-strong", "surface", 3],
  ];
  for (const [a, b, min] of pares) assert.ok(razon(a, b) >= min, `${a} sobre ${b}: ${razon(a, b).toFixed(2)}`);
});
