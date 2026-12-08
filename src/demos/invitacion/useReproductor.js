import { useEffect, useReducer } from "react";

const PASO = 100;

function reducir(estado, accion) {
  switch (accion.tipo) {
    case "avanzar": {
      const ms = estado.ms + PASO;
      if (ms < accion.duracion) return { ...estado, ms };
      if (estado.escena < accion.total - 1) return { ...estado, escena: estado.escena + 1, ms: 0 };
      return { ...estado, ms: accion.duracion, reproduciendo: false, fin: true };
    }
    case "alternar":
      return { ...estado, reproduciendo: !estado.reproduciendo };
    case "reiniciar":
      return { escena: 0, ms: 0, reproduciendo: true, fin: false };
    default:
      return estado;
  }
}

// Controla un clip hecho de escenas: avanza solo, se puede pausar y repetir.
export function useReproductor(total, duracion, { autoplay = true } = {}) {
  const [estado, despachar] = useReducer(reducir, { escena: 0, ms: 0, reproduciendo: autoplay, fin: false });

  useEffect(() => {
    if (!estado.reproduciendo) return;
    const t = setInterval(() => despachar({ tipo: "avanzar", total, duracion }), PASO);
    return () => clearInterval(t);
  }, [estado.reproduciendo, total, duracion]);

  return {
    ...estado,
    progreso: estado.ms / duracion,
    alternar: () => despachar({ tipo: "alternar" }),
    reiniciar: () => despachar({ tipo: "reiniciar" }),
  };
}
