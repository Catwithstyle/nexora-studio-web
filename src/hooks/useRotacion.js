import { useCallback, useEffect, useState } from "react";

// Avanza un índice cada `intervalo` ms mientras `auto` esté activo.
// Elegir un elemento a mano detiene la rotación; `retener` la frena solo mientras dure
// (por ejemplo, con el mouse encima del celular).
export function useRotacion(total, intervalo, { desactivada = false } = {}) {
  const [actual, setActual] = useState(0);
  const [auto, setAuto] = useState(true);
  const [retenida, setRetenida] = useState(false);
  const girando = auto && !desactivada && !retenida;

  useEffect(() => {
    if (!girando) return;
    const t = setInterval(() => setActual((i) => (i + 1) % total), intervalo);
    return () => clearInterval(t);
  }, [girando, total, intervalo]);

  const elegir = useCallback((i) => {
    setAuto(false);
    setActual(i);
  }, []);

  const pausar = useCallback(() => setAuto(false), []);
  const alternar = useCallback(() => setAuto((v) => !v), []);
  const retener = useCallback((valor) => setRetenida(valor), []);

  return { actual, girando, pausado: !auto, elegir, pausar, alternar, retener };
}
