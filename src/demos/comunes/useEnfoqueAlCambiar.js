import { useEffect, useRef } from "react";

// Lleva el foco al elemento cuando `clave` cambia (por ejemplo, al pasar de pantalla).
// No enfoca al montar: así los demos no roban el foco al cargar la página.
export function useEnfoqueAlCambiar(clave) {
  const ref = useRef(null);
  const previa = useRef(clave);

  useEffect(() => {
    if (previa.current === clave) return;
    previa.current = clave;
    ref.current?.focus({ preventScroll: true });
  }, [clave]);

  return ref;
}
