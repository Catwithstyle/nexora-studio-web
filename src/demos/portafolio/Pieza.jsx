import estilos from "./DemoPortafolio.module.css";

// Pieza de diseño dibujada con CSS. `grande` la usa la vista ampliada.
export function Pieza({ trabajo, grande = false }) {
  return (
    <span className={`${estilos.pieza} ${estilos[trabajo.estilo]} ${grande ? estilos.piezaGrande : ""}`} aria-hidden="true">
      <span>{trabajo.titulo}</span>
    </span>
  );
}
