import type { Especie } from "./tipos.ts";

export type NivelId = "rojo" | "naranja" | "amarillo" | "verde";

export interface Nivel {
  id: NivelId;
  nombre: string;
  plazo: string;
  accion: string;
  signos: { id: string; texto: string; especies?: Especie[] }[];
}

/* Orientación conservadora: no diagnostica ni indica remedios. Ante la duda, sube de nivel. */
export const NIVELES: Nivel[] = [
  {
    id: "rojo",
    nombre: "Emergencia vital",
    plazo: "Sal ahora",
    accion: "Ven de inmediato y llama en el camino para preparar el box.",
    signos: [
      { id: "respira-mal", texto: "Le cuesta respirar o tiene la lengua azulada" },
      { id: "colapso", texto: "Se desmayó, no reacciona o no puede pararse" },
      { id: "convulsion", texto: "Está convulsionando o acaba de convulsionar" },
      { id: "sangrado", texto: "Sangra y no se detiene" },
      { id: "golpe", texto: "Lo atropellaron o cayó de altura" },
      { id: "abdomen", texto: "Abdomen hinchado e intenta vomitar sin lograrlo", especies: ["perro"] },
      { id: "no-orina", texto: "Intenta orinar y no le sale nada", especies: ["gato"] },
      { id: "toxico", texto: "Comió veneno, chocolate, uvas o un remedio de personas", especies: ["perro"] },
      { id: "toxico-gato", texto: "Comió lirios, veneno o un remedio de personas", especies: ["gato"] },
    ],
  },
  {
    id: "naranja",
    nombre: "Urgencia",
    plazo: "Antes de 2 horas",
    accion: "Llámanos y ven dentro de las próximas dos horas.",
    signos: [
      { id: "vomitos", texto: "Vomita varias veces y está decaído" },
      { id: "ojo", texto: "Se golpeó un ojo o no puede abrirlo" },
      { id: "dolor", texto: "Se queja, tiembla o no deja que lo toquen" },
      { id: "diarrea-sangre", texto: "Tiene diarrea con sangre" },
      { id: "sin-comer-gato", texto: "Lleva un día sin comer", especies: ["gato"] },
      { id: "herida", texto: "Tiene una herida profunda o una mordida" },
    ],
  },
  {
    id: "amarillo",
    nombre: "Prioritario",
    plazo: "Hoy",
    accion: "Pide una hora para hoy. Si empeora, ven sin esperar.",
    signos: [
      { id: "cojera", texto: "Cojea, pero apoya la pata" },
      { id: "oido", texto: "Se rasca mucho una oreja o le huele mal" },
      { id: "piel", texto: "Tiene picazón con heridas en la piel" },
      { id: "sin-comer-perro", texto: "Lleva un día sin comer, pero está activo", especies: ["perro"] },
      { id: "diarrea", texto: "Tiene diarrea sin sangre y sigue animado" },
    ],
  },
  {
    id: "verde",
    nombre: "Programable",
    plazo: "Esta semana",
    accion: "Reserva la hora que más te acomode.",
    signos: [
      { id: "vacunas", texto: "Le tocan vacunas o desparasitación" },
      { id: "chequeo", texto: "Quiero un chequeo o una segunda opinión" },
      { id: "esterilizar", texto: "Quiero esterilizar" },
      { id: "dientes", texto: "Tiene mal aliento o sarro" },
    ],
  },
];

export const signosDe = (nivel: Nivel, especie: Especie) =>
  nivel.signos.filter((s) => !s.especies || s.especies.includes(especie));

export const AVISO_TRIAJE =
  "Es una orientación y no reemplaza la evaluación de un médico veterinario. Si dudas entre dos niveles, elige el más urgente.";
