/** Móvil chileno en el formato que usa WhatsApp: 569XXXXXXXX. Devuelve null si no lo es. */
export function normalizarMovil(texto: string): string | null {
  const d = texto.replace(/\D/g, "").replace(/^0+/, "");
  const local = d.startsWith("56") ? d.slice(2) : d;
  if (/^9\d{8}$/.test(local)) return `56${local}`;
  return null;
}

/** Va dando forma mientras se escribe: +56 9 1234 5678. */
export function formatearMovil(texto: string): string {
  let d = texto.replace(/\D/g, "");
  if (d.startsWith("56")) d = d.slice(2);
  d = d.slice(0, 9);
  if (!d) return "";
  return `+56 ${[d.slice(0, 1), d.slice(1, 5), d.slice(5)].filter(Boolean).join(" ")}`;
}
