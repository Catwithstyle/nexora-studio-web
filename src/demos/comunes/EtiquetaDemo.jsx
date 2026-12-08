import estilos from "./comunes.module.css";

// Marca cada página de muestra como "Demo": son negocios inventados.
export function EtiquetaDemo({ className = "" }) {
  return <span className={`${estilos.etiqueta} ${className}`}>Demo</span>;
}
