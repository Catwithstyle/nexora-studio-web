import { motion } from "motion/react";
import estilos from "./SolDelLago.module.css";

export function SolDelLago({ animar }) {
  return (
    <div className={estilos.sol} aria-hidden="true">
      {[0, 1, 2].map((n) => (
        <motion.span
          key={n}
          className={estilos.onda}
          initial={animar ? { scale: 0.6, opacity: 0 } : false}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 + n * 0.15, ease: "easeOut" }}
        />
      ))}
      <motion.span
        className={estilos.disco}
        initial={animar ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.2 }}
      />
    </div>
  );
}
