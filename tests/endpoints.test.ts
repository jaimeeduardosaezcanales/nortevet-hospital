import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { afterEach, beforeEach, test } from "node:test";
import { POST as checkout } from "../src/app/api/checkout/mercadopago/route.ts";
import { POST as ingesta } from "../src/app/api/leads/ingest/route.ts";
import { POST as webhook } from "../src/app/api/webhook/mercadopago/route.ts";
import { cuposDelDia, proximosDias } from "../src/lib/cupos.ts";
import { estadoAbono } from "../src/lib/mercadopago.ts";

/* fetch siempre simulado: estas pruebas nunca llaman a Clinyx ni a Mercado Pago. */
const CLAVES = ["CLINYX_INGEST_TOKEN", "MERCADOPAGO_ACCESS_TOKEN", "MERCADOPAGO_WEBHOOK_SECRET"];
let llamadas: { url: string; init?: RequestInit }[] = [];
let respuesta: () => Response;
let ip = 0;
beforeEach(() => {
  for (const c of CLAVES) delete process.env[c];
  llamadas = [];
  respuesta = () => Response.json({});
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url: String(url), init });
    return respuesta();
  };
  console.error = console.info = () => {};
});
afterEach(() => CLAVES.forEach((c) => delete process.env[c]));

const pedir = (cuerpo: unknown, desde = `10.0.0.${++ip}`) =>
  new Request("http://localhost/api", { method: "POST", body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo), headers: { "x-forwarded-for": desde } });

function reserva(cambios = {}) {
  const ahora = new Date();
  const { fecha } = proximosDias(ahora).find((d) => d.libres > 0)!;
  const hora = cuposDelDia(fecha, ahora).find((c) => c.libre)!.hora;
  return {
    tipo: "reserva", servicioId: "consulta-general", mascota: "Toby", especie: "perro", sexo: "macho", etapa: "adulto", motivo: "Control",
    fecha, hora, nombre: "Ana Prueba", rut: "12.345.678-5", telefono: "+56 9 1234 5678", correo: "ana@ejemplo.cl", consentimiento: true, ...cambios,
  };
}

test("sin credenciales: valida, entrega código y no llama a nadie", async () => {
  const r = await ingesta(pedir(reserva()));
  const d = await r.json();
  assert.equal(r.status, 200);
  assert.equal(d.modo, "demo");
  assert.match(d.codigo, /^NV-/);
  assert.equal(llamadas.length, 0);
});

test("rechaza datos malos, hora ocupada, cuerpo roto y exceso de intentos", async () => {
  const malo = await ingesta(pedir(reserva({ rut: "11", consentimiento: false })));
  assert.equal(malo.status, 400);
  assert.deepEqual(Object.keys((await malo.json()).errores).sort(), ["consentimiento", "rut"]);
  assert.equal((await ingesta(pedir(reserva({ hora: "03:00" })))).status, 409);
  assert.equal((await ingesta(pedir("{no"))).status, 400);
  assert.equal((await ingesta(pedir("x".repeat(30_000)))).status, 400);
  const estados = [];
  for (let i = 0; i < 9; i++) estados.push((await ingesta(pedir(reserva(), "9.9.9.9"))).status);
  assert.equal(estados[7], 200);
  assert.equal(estados[8], 429);
});

test("campo trampa: parece aceptado, pero no se envía", async () => {
  process.env.CLINYX_INGEST_TOKEN = "t";
  assert.equal((await ingesta(pedir({ ...reserva(), website: "spam" }))).status, 200);
  assert.equal(llamadas.length, 0);
});

test("con token: envía el contrato de Clinyx; si falla, responde 502", async () => {
  process.env.CLINYX_INGEST_TOKEN = "t";
  respuesta = () => Response.json({ ok: true }, { status: 201 });
  assert.equal((await (await ingesta(pedir(reserva()))).json()).modo, "real");
  const enviado = JSON.parse(String(llamadas[0].init!.body));
  for (const campo of ["nombre", "correo", "telefono", "servicio", "mensaje", "origen", "consentimientoEl", "versionConsentimiento"]) assert.ok(enviado[campo], campo);
  respuesta = () => Response.json({}, { status: 500 });
  assert.equal((await ingesta(pedir(reserva()))).status, 502);
});

test("abono: el monto lo pone el servidor", async () => {
  const pedido = { codigo: "NV-ABC234", servicioId: "consulta-general", unit_price: 1 };
  assert.equal((await (await checkout(pedir(pedido))).json()).modo, "demo");
  process.env.MERCADOPAGO_ACCESS_TOKEN = "t";
  respuesta = () => Response.json({ init_point: "https://mp.example/pagar" });
  assert.equal((await (await checkout(pedir(pedido))).json()).url, "https://mp.example/pagar");
  const pref = JSON.parse(String(llamadas[0].init!.body));
  assert.equal(pref.items[0].unit_price, 15000);
  assert.equal(pref.external_reference, "NV-ABC234");
  assert.equal((await checkout(pedir({ ...pedido, codigo: "x" }))).status, 400);
});

test("aprobado solo si Mercado Pago lo confirma para esa reserva y ese monto", async () => {
  const q = { codigo: "NV-ABC234", abono: "1", payment_id: "123" };
  assert.equal(await estadoAbono(q), "simulado");
  process.env.MERCADOPAGO_ACCESS_TOKEN = "t";
  const pago = { status: "approved", external_reference: "NV-ABC234", transaction_amount: 15000, currency_id: "CLP" };
  const casos: [object, string][] = [[{}, "aprobado"], [{ external_reference: "NV-ZZZ222" }, "sin-verificar"], [{ transaction_amount: 1 }, "sin-verificar"], [{ status: "pending" }, "pendiente"], [{ status: "rejected" }, "rechazado"]];
  for (const [cambio, esperado] of casos) {
    respuesta = () => Response.json({ ...pago, ...cambio });
    assert.equal(await estadoAbono(q), esperado);
  }
  assert.equal(await estadoAbono({ ...q, payment_id: "../me" }), "sin-verificar");
});

test("webhook: exige clave configurada y firma HMAC correcta", async () => {
  const aviso = (v1: string) => new Request("http://localhost/api?data.id=123", { method: "POST", headers: { "x-request-id": "r1", "x-signature": `ts=99,v1=${v1}` } });
  const buena = createHmac("sha256", "s").update("id:123;request-id:r1;ts:99;").digest("hex");
  assert.equal((await webhook(aviso(buena))).status, 503);
  process.env.MERCADOPAGO_WEBHOOK_SECRET = "s";
  assert.equal((await webhook(aviso(buena))).status, 200);
  assert.equal((await webhook(aviso(buena.replace(/^./, (c) => (c === "0" ? "1" : "0"))))).status, 401);
  assert.equal((await webhook(new Request("http://localhost/api?data.id=123", { method: "POST" }))).status, 401);
});
