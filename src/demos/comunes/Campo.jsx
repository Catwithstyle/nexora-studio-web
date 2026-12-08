import { useId } from "react";
import estilos from "./ui.module.css";

// Campo con etiqueta y mensaje de error enlazado para lectores de pantalla.
// `como` permite usar "textarea" o "select" en lugar de "input".
export function Campo({ etiqueta, error, como: Control = "input", children, ...resto }) {
  const id = useId();
  const idError = `${id}-error`;
  return (
    <div className={estilos.campo}>
      <label htmlFor={id}>{etiqueta}</label>
      <Control id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? idError : undefined} {...resto}>
        {children}
      </Control>
      {error && (
        <p id={idError} className={estilos.error}>
          {error}
        </p>
      )}
    </div>
  );
}
