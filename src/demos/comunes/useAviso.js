import { useEffect, useState } from "react";

// Mensaje corto que se borra solo después de `duracion` ms.
export function useAviso(duracion = 2200) {
  const [texto, setTexto] = useState("");

  useEffect(() => {
    if (!texto) return;
    const t = setTimeout(() => setTexto(""), duracion);
    return () => clearTimeout(t);
  }, [texto, duracion]);

  return [texto, setTexto];
}
