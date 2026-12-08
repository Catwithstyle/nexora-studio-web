import { createContext, useContext } from "react";

export const ContextoPreferencias = createContext(null);

export function usePreferencias() {
  return useContext(ContextoPreferencias);
}

// t("Hola", "Hello") o t({ es: "Hola", en: "Hello" }) devuelve el texto del idioma activo.
export function crearTraductor(idioma) {
  return function t(es, en) {
    if (es && typeof es === "object" && "es" in es) return es[idioma] ?? es.es;
    return idioma === "en" && en !== undefined ? en : es;
  };
}

export function useT() {
  return usePreferencias().t;
}
