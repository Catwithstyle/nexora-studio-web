import { AnimatePresence, motion } from "motion/react";
import { useT } from "../../preferencias/contexto.js";
import estilos from "./ui.module.css";

// `texto` puede ser un texto o un objeto { es, en }.
export function Aviso({ texto }) {
  const t = useT();
  const mostrado = texto ? t(texto) : "";
  return (
    <AnimatePresence>
      {mostrado && (
        <motion.p
          key={mostrado}
          className={estilos.aviso}
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
        >
          {mostrado}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
