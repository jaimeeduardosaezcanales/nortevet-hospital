import { ABONO_CLP } from "./sitio.ts";
import { formatoClp } from "../lib/formato.ts";

export const FAQ = [
  {
    q: "¿Puedo llegar a urgencias sin llamar?",
    a: "Sí, atendemos las 24 horas. Si alcanzas a llamar en el camino, preparamos el box antes de que llegues.",
  },
  {
    q: "¿Los valores publicados son finales?",
    a: "Son valores desde. Si hace falta algo más, recibes el presupuesto por escrito y decides antes de seguir.",
  },
  {
    q: "¿Para qué sirve el abono al reservar?",
    a: `Es opcional. Son ${formatoClp(ABONO_CLP)} que se descuentan de la atención. Puedes mover la hora o pedir la devolución hasta 24 horas antes.`,
  },
  {
    q: "¿Cómo separan a los perros de los gatos?",
    a: "Tienen salas de espera, boxes y hospitalización distintos. Al llegar con un gato pasas directo a su sala.",
  },
  {
    q: "¿Ayudan con el microchip y el registro?",
    a: "Sí. Implantamos el microchip y te guiamos para inscribir a tu mascota en el Registro Nacional, como pide la Ley 21.020.",
  },
  {
    q: "¿Qué hacen con mis datos?",
    a: "Se usan solo para gestionar la atención, según la Ley 21.719. Puedes pedir verlos, corregirlos o borrarlos por correo.",
  },
] as const;
