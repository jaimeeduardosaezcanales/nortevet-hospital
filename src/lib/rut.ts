/* ==========================================================================
   RUT CHILENO · UNA SOLA FORMA CANÓNICA (MÓDULO 11)
   ========================================================================== */

/**
 * Limpia y normaliza un RUT a su forma canónica:
 * Cuerpo sin puntos ni ceros a la izquierda, guion, y dígito verificador en mayúscula.
 *
 *   " 16.771.204-k "  ->  "16771204-K"
 *   "167712049"       ->  "16771204-9"
 *   "097004000-5"     ->  "97004000-5"
 */
export function limpiarRut(rut: string | null | undefined): string {
  if (!rut || typeof rut !== 'string') return ''
  const limpio = rut.replace(/[^0-9kK]/g, '').toUpperCase()
  if (limpio.length < 2) return ''

  const dv = limpio.slice(-1)
  const cuerpo = limpio.slice(0, -1).replace(/^0+/, '')
  if (!cuerpo) return ''

  return `${cuerpo}-${dv}`
}

/**
 * Formatea un RUT con puntos y guion para despliegue visual en interfaz, fichas y boletas.
 * Ejemplo: "123456785" -> "12.345.678-5"
 */
export function formatearRut(rut: string | null | undefined): string {
  const normalizado = limpiarRut(rut)
  if (!normalizado || !normalizado.includes('-')) return normalizado || ''

  const [cuerpo, dv] = normalizado.split('-')
  const cuerpoFormateado = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${cuerpoFormateado}-${dv}`
}

/**
 * Valida un RUT chileno aplicando el algoritmo Módulo 11 oficial.
 * Exige cuerpo de 6 a 9 dígitos numéricos.
 */
export function validarRut(rut: string | null | undefined): boolean {
  if (!rut || typeof rut !== 'string') return false
  const limpio = limpiarRut(rut)
  if (!limpio) return false

  const [cuerpo, dv] = limpio.split('-')
  if (!/^\d{6,9}$/.test(cuerpo)) return false

  let suma = 0
  let multiplicador = 2

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number.parseInt(cuerpo[i], 10) * multiplicador
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1
  }

  const resto = suma % 11
  const dvCalculado = resto === 0 ? '0' : resto === 1 ? 'K' : String(11 - resto)

  return dvCalculado === dv.toUpperCase()
}

/** Da formato chileno MIENTRAS se escribe ("123456785" -> "12.345.678-5"): solo dígitos y K, puntos cada tres, guion antes del verificador. */
export function formatearRutAlEscribir(texto: string | null | undefined): string {
  const limpio = (texto ?? '').replace(/[^0-9kK]/g, '').toUpperCase().slice(0, 9)
  if (limpio.length <= 1) return limpio
  const dv = limpio.slice(-1)
  const cuerpo = limpio.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${cuerpo}-${dv}`
}
