export type Especie = "perro" | "gato";
export type Etapa = "cachorro" | "adulto" | "senior";

export const ESPECIES: { id: Especie; label: string }[] = [
  { id: "perro", label: "Perro" },
  { id: "gato", label: "Gato" },
];

export const ETAPAS: { id: Etapa; label: (e: Especie) => string; rango: string }[] = [
  { id: "cachorro", label: (e) => (e === "gato" ? "Gatito" : "Cachorro"), rango: "hasta 1 año" },
  { id: "adulto", label: () => "Adulto", rango: "1 a 7 años" },
  { id: "senior", label: () => "Senior", rango: "más de 7 años" },
];

export const esEspecie = (v: unknown): v is Especie => v === "perro" || v === "gato";
export const esEtapa = (v: unknown): v is Etapa => v === "cachorro" || v === "adulto" || v === "senior";
