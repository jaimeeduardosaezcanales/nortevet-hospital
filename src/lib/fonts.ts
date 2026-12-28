import { Figtree, Saira_Semi_Condensed } from "next/font/google";

/** Figtree para todo el sitio. Saira solo para la palabra gigante de la portada. */
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const saira = Saira_Semi_Condensed({ subsets: ["latin"], weight: "800", variable: "--font-saira", display: "swap" });

export const fontVariables = `${figtree.variable} ${saira.variable}`;
