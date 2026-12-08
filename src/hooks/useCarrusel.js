import { useCallback, useEffect, useState } from "react";

// Sigue qué tarjeta está centrada en una fila con scroll horizontal y permite
// mover la fila de a una tarjeta. Si la fila no tiene scroll (cuadrícula en PC), no hace nada.
export function useCarrusel(ref) {
  const [activa, setActiva] = useState(0);
  const [conScroll, setConScroll] = useState(false);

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
    setActiva(mejor);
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
    fila.addEventListener("scroll", alMover, { passive: true });
    const observador = new ResizeObserver(alMover);
    observador.observe(fila);
    return () => {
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
