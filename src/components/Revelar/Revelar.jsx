import { motion, useReducedMotion } from "motion/react";

// Aparece al entrar en pantalla. Arranca cuando se ve un 12 % del bloque,
// así el contenido ya está en su lugar antes de terminar de bajar.
export function Revelar({ className, children, retraso = 0, distancia = 36 }) {
  const reducir = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducir ? false : { opacity: 0, y: distancia }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay: retraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
