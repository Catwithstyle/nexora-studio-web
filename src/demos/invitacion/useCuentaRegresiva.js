import { useEffect, useState } from "react";

function restante(fecha) {
  const ms = Math.max(0, fecha - Date.now());
  return {
    dias: Math.floor(ms / 86400000),
    horas: Math.floor(ms / 3600000) % 24,
    minutos: Math.floor(ms / 60000) % 60,
  };
}

// Días, horas y minutos que faltan para una fecha. Se actualiza cada 30 s.
export function useCuentaRegresiva(fecha) {
  const [valor, setValor] = useState(() => restante(fecha));

  useEffect(() => {
    const t = setInterval(() => setValor(restante(fecha)), 30000);
    return () => clearInterval(t);
  }, [fecha]);

  return valor;
}
