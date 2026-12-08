import { useMotionValue, useSpring, useTransform } from "motion/react";

const resorte = { stiffness: 120, damping: 18 };

// Inclina un elemento en 3D siguiendo el mouse. Con el dedo no hace nada,
// para no pelear con el desplazamiento en celulares.
export function useInclinacion({ desactivada = false, grados = 12 } = {}) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-grados, grados]), resorte);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [grados * 0.66, -grados * 0.66]), resorte);

  function alMover(e) {
    if (desactivada || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  function alSalir() {
    px.set(0);
    py.set(0);
  }

  return { estilo: { rotateX, rotateY }, alMover, alSalir };
}
