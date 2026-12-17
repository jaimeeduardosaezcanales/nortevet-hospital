# NorteVet — Reglas de Ingeniería (Studio Onyx)

Generado con **Onyx Web Generator v2.0** · Vertical: `clinic` · Preset: `Clinic Editorial`.

## Stack y Reglas Base
- **Next.js 16 (App Router) + React 19 + Tailwind CSS v4 (CSS-first)**. No existe `tailwind.config.js`; todos los tokens viven en `src/app/globals.css`.
- **Ramas de trabajo**: Todo cambio se hace y commitea en `develop`. `main` es producción (Vercel despliega solo desde `main`).
- **Verificación obligatoria antes de cerrar**: `npm run verify` (`typecheck` + `lint` + `build`).
- **No inventar métricas, precios ni testimonios**: todo dato comercial publicado debe ser real y verificable.

## Sistema Visual (Clinic Editorial)
- Usa exclusivamente los tokens semánticos (`bg-bg`, `bg-surface`, `text-on-surface`, `text-on-surface-variant`, `border-ghost`, `bg-primary`, `text-accent`).
- No hardcodees colores hex en componentes.
- Usa sombra suave únicamente en tarjetas destacadas.

## Invariantes Clínicas (Nicho 1)
- Ingesta a Clinyx (`/api/leads/ingest`) siempre exige consentimiento Ley 21.719.
- Abonos anti no-show vía Mercado Pago con validación criptográfica HMAC-SHA256 en `/api/webhook/mercadopago`.
- No publicar datos de pacientes ni fotos clínicas sin autorización explícita.
