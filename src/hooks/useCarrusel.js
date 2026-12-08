import { useCallback, useEffect, useRef, useState } from "react";

// Sigue qué tarjeta está centrada en una fila con scroll horizontal y permite
// mover la fila de a una tarjeta. Si la fila no tiene scroll (cuadrícula en PC), no hace nada.
export function useCarrusel(ref) {
  const [activa, setActiva] = useState(0);
  const [conScroll, setConScroll] = useState(false);
  // Tarjeta donde va a frenar el carrusel. Mientras se mueve hacia ella, la medición por
  // posición no la cambia, para que el punto no salte de ida y vuelta.
  const destino = useRef(null);

  const medir = useCallback(() => {
    const fila = ref.current;
    if (!fila) return;
    setConScroll(fila.scrollWidth > fila.clientWidth + 4);
    const centro = fila.scrollLeft + fila.clientWidth / 2;
    let mejor = 0;
    let distancia = Infinity;
    [...fila.children].forEach((hijo, i) => {
      const d = Math.abs(hijo.offsetLeft + hijo.offsetWidth / 2 - centro);
      if (d < distancia) {
        distancia = d;
        mejor = i;
      }
    });
    if (destino.current === null) setActiva(mejor);
  }, [ref]);

  useEffect(() => {
    const fila = ref.current;
    if (!fila) return;
    medir();
    let cuadro = 0;
    const alMover = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(medir);
    };
    // Chrome avisa a qué tarjeta va a frenar apenas se suelta el dedo, antes de que termine
    // de moverse: así el celular crece y el punto cambia al instante, sin esperar.
    const alElegirDestino = (e) => {
      const i = [...fila.children].indexOf(e.snapTargetInline);
      if (i < 0) return;
      destino.current = i;
      setActiva(i);
    };
    const alFrenar = () => {
      destino.current = null;
      medir();
    };
    fila.addEventListener("scrollend", alFrenar);
    fila.addEventListener("scrollsnapchanging", alElegirDestino);
    fila.addEventListener("scroll", alMover, { passive: true });
    const observador = new ResizeObserver(alMover);
    observador.observe(fila);
    return () => {
      fila.removeEventListener("scrollsnapchanging", alElegirDestino);
      fila.removeEventListener("scrollend", alFrenar);
      fila.removeEventListener("scroll", alMover);
      observador.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, [ref, medir]);

  const irA = useCallback(
    (i) => {
      const fila = ref.current;
      const hijo = fila?.children[i];
      if (!hijo) return;
      // Con las flechas el cambio también se marca de inmediato
      destino.current = i;
      setActiva(i);
      const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
      fila.scrollTo({
        left: hijo.offsetLeft + hijo.offsetWidth / 2 - fila.clientWidth / 2,
        behavior: reducir ? "auto" : "smooth",
      });
    },
    [ref],
  );

  return { activa, conScroll, irA };
}
