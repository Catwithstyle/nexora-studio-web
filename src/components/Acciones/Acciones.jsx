import estilos from "./Acciones.module.css";

// Fila de botones que se acomoda en varias líneas si no cabe.
export function Acciones({ centrado = false, className = "", children }) {
  const clases = [estilos.acciones, centrado && estilos.centrado, className].filter(Boolean).join(" ");
  return <div className={clases}>{children}</div>;
}
