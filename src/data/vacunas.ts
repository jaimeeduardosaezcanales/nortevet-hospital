import type { Especie } from "./tipos.ts";

/* Bases: guía WSAVA 2024 (serie inicial hasta las 16 semanas o más y refuerzo desde las 26)
   y reglamento chileno de control de la rabia (desde los 2 meses, refuerzo al año). */
export const CALENDARIO: Record<Especie, { edad: string; que: string; nota: string }[]> = {
  perro: [
    { edad: "6 a 8 semanas", que: "Primera séxtuple u óctuple", nota: "Con examen y primera desparasitación." },
    { edad: "Hasta las 16 semanas", que: "Refuerzos cada 2 a 4 semanas", nota: "La última dosis, a las 16 semanas o después." },
    { edad: "Desde los 2 meses", que: "Antirrábica", nota: "Obligatoria en Chile. Primer refuerzo al año." },
    { edad: "Desde los 2 meses", que: "Microchip e inscripción", nota: "Registro Nacional de Mascotas, Ley 21.020." },
    { edad: "Desde las 26 semanas", que: "Refuerzo de la serie inicial", nota: "La fecha exacta la define el veterinario." },
    { edad: "Adulto", que: "Control anual", nota: "Los refuerzos dependen de la vacuna y del riesgo de cada perro." },
  ],
  gato: [
    { edad: "6 a 8 semanas", que: "Primera triple felina", nota: "Con examen y primera desparasitación." },
    { edad: "Hasta las 16 semanas", que: "Refuerzos cada 2 a 4 semanas", nota: "La última dosis, a las 16 semanas o después." },
    { edad: "Desde las 8 semanas", que: "Test retroviral y leucemia", nota: "Dos dosis, si el test es negativo." },
    { edad: "Desde los 2 meses", que: "Antirrábica", nota: "Obligatoria en Chile. Primer refuerzo al año." },
    { edad: "Desde los 2 meses", que: "Microchip e inscripción", nota: "Registro Nacional de Mascotas, Ley 21.020." },
    { edad: "Adulto", que: "Control anual", nota: "Los refuerzos dependen de si sale de casa y de su salud." },
  ],
};
