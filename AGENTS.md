# NorteVet: reglas del proyecto (Studio Onyx)

Hospital veterinario **conceptual** en Valdivia. Es una muestra comercial de Studio Onyx, no un cliente.

## Base
- Next.js 16 (App Router), React 19, Tailwind CSS v4 sin `tailwind.config.js`. Todo se trabaja en `develop`; `main` publica en Vercel.
- Antes de cerrar un cambio: `npm run verify` (tipos, lint, pruebas y build).
- Los módulos de `src/data` y `src/lib` se importan entre sí con ruta relativa y extensión `.ts`: así corren con `node --test`.

## Datos: una sola fuente
- Precios, planes, equipo, horarios, triaje y preguntas viven en `src/data/`. Ningún precio se escribe en una página.
- El ahorro de cada plan se calcula desde los aranceles (`calcularPlan`).

## Honestidad (Ley 19.496)
- Se mantiene visible que es una demostración: pie de página, `/urgencias`, `/equipo` y comprobante de reserva.
- Equipo con iniciales, nunca con fotos de personas reales. Relatos rotulados como ilustrativos, sin estrellas ni cifras.
- «Protocolo Cat-Friendly», nunca «certificado»: esa certificación existe y NorteVet no la tiene.
- El sitio va `noindex` salvo `NEXT_PUBLIC_INDEXAR=1`.

## Dominio
- Vocabulario veterinario: tutor o tutora, mascota, paciente canino o felino.
- Normas que aplican: Ley 21.020 (tenencia responsable) y Ley 21.719 (datos personales). Las de medicina humana, no.
- El triaje orienta, no diagnostica ni indica remedios. Ante la duda, sube de nivel.

## Diseño
- Tokens en `src/app/globals.css`; `tests/base.test.ts` mide sus contrastes. Sin colores sueltos en componentes.
- Idea: perros en amarillo (`perro`), gatos en azul (`gato`, `gato-noche`), los dos colores que mejor distingue un perro. Se usan en bloques grandes, no como detalle.
- Una sola familia, Schibsted Grotesk: títulos en 800, texto en 400. Sin `tabular-nums`: separa los puntos de los precios.
- Radios: botones en píldora, campos 14 px, bloques 28 px. Sin sombras ni barras de color al costado de las cajas.
- Fotos de animales sobre fondo liso amarillo o azul, con el bloque del mismo color. No mezclar con fotos de ambiente.
- El rojo (`urgent`) es solo para urgencias y triaje crítico. Los errores de formulario usan `accent`.
- Fotos en `public/images`, con autor y licencia en `docs/fotos.md`.

## Integraciones
- Reservas y contacto: `POST /api/leads/ingest`, con el contrato de ClinyxApp (`servicio`, `consentimientoEl`, `versionConsentimiento`).
- Abono: el monto lo pone el servidor. «Aprobado» solo se muestra si Mercado Pago lo confirma.
- Webhook: HMAC-SHA256; sin clave configurada, rechaza.
- Sin credenciales, todo funciona en modo demostración y la pantalla lo dice.
- No hay agenda compartida: las horas ocupadas son simuladas y no impiden una doble reserva. Un cliente real necesita base de datos.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
