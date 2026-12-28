"use client";

import { useSyncExternalStore } from "react";
import { hoyEnChile } from "./cupos.ts";

const sinSuscripcion = () => () => {};

/** Fecha de hoy en Chile. null en el HTML estático, para no congelar el día en que se compiló. */
export const useHoy = (): string | null => useSyncExternalStore(sinSuscripcion, hoyEnChile, () => null);
