/** Sin 0/O ni 1/I/L: se dicta por teléfono sin confusiones. */
const LETRAS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function crearCodigo(prefijo: "NV" | "UR" = "NV") {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `${prefijo}-${[...bytes].map((b) => LETRAS[b % LETRAS.length]).join("")}`;
}

export const CODIGO_RE = /^NV-[A-HJKMNP-Z2-9]{6}$/;
