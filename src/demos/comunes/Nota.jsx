import estilos from "./comunes.module.css";

// Explica qué haría un botón en la página real del cliente.
export function Nota({ children }) {
  return (
    <p className={estilos.nota} role="status">
      {children}
    </p>
  );
}
