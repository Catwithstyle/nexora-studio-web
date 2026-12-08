import { createContext, useContext } from "react";

// true cuando el demo se dibuja como vista previa sin interacción (galería).
// Así nada arranca solo en un lugar donde no se puede pausar.
export const ContextoVistaPrevia = createContext(false);

export function useEsVistaPrevia() {
  return useContext(ContextoVistaPrevia);
}
