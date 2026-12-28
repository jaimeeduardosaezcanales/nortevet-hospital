import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
/** Solo para cifras clínicas, códigos de reserva y horas. */
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const fontVariables = `${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`;
