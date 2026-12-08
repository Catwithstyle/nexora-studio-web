import { useT } from "../../preferencias/contexto.js";
import estilos from "./ui.module.css";

export function Contador({ valor, alCambiar, min = 0, max = 20, etiqueta }) {
  const t = useT();
  return (
    <div className={estilos.contador} role="group" aria-label={etiqueta}>
      <button type="button" onClick={() => alCambiar(valor - 1)} disabled={valor <= min} aria-label={t("Quitar uno", "Remove one")}>
        −
      </button>
      <output aria-live="polite">{valor}</output>
      <button type="button" onClick={() => alCambiar(valor + 1)} disabled={valor >= max} aria-label={t("Agregar uno", "Add one")}>
        +
      </button>
    </div>
  );
}
