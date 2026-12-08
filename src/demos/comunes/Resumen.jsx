import { cordobas } from "../../lib/formato.js";
import estilos from "./ui.module.css";

// Lista de montos con total al final. filas: [{ etiqueta, monto }]
export function Resumen({ filas, total }) {
  return (
    <div className={estilos.resumen}>
      {filas.map((f) => (
        <div key={f.etiqueta} className={estilos.fila}>
          <span>{f.etiqueta}</span>
          <span>{typeof f.monto === "number" ? cordobas(f.monto) : f.monto}</span>
        </div>
      ))}
      <div className={`${estilos.fila} ${estilos.total}`}>
        <span>Total</span>
        <span>{cordobas(total)}</span>
      </div>
    </div>
  );
}
