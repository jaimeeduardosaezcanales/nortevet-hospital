import { Schibsted_Grotesk } from "next/font/google";

/** Una sola familia: títulos en 800, texto en 400. */
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });

export const fontVariables = schibsted.variable;
