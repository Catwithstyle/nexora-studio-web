import { marca, whatsapp } from "../data/sitio.js";

export function enlaceWhatsapp(mensaje) {
  return `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

// Cada mensaje recibe `t` para salir en el idioma que el visitante está usando.
export const mensajes = {
  cotizar: (t) =>
    t(
      `Hola ${marca}, quiero cotizar una página web para mi negocio.`,
      `Hi ${marca}, I'd like a quote for a website for my business.`,
    ),
  demo: (demo, t) =>
    t(
      `Hola ${marca}, vi el demo de ${t(demo.tipo).toLowerCase()} y quiero una así.`,
      `Hi ${marca}, I saw the ${t(demo.tipo).toLowerCase()} demo and I want one like it.`,
    ),
  personalizada: (opciones, t) =>
    t(
      `Hola ${marca}, quiero una página para "${opciones.nombre}". Me gustó el color ${opciones.color} y la letra ${opciones.letra}.`,
      `Hi ${marca}, I want a website for "${opciones.nombre}". I liked the ${opciones.color} color and the ${opciones.letra} font.`,
    ),
};
