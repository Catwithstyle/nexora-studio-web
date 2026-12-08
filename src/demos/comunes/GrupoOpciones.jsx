import { useId } from "react";
import { useT } from "../../preferencias/contexto.js";
import estilos from "./ui.module.css";

// Radios con aspecto de tarjeta. useId evita que dos copias del mismo demo
// (portada, galería y diálogo) compartan el mismo grupo de radios.
export function GrupoOpciones({ etiqueta, opciones, valor, alCambiar, columnas = 2 }) {
  const nombre = useId();
  const t = useT();
  return (
    <fieldset className={estilos.grupo}>
      <legend>{etiqueta}</legend>
      <div className={estilos.opciones} style={{ "--columnas": columnas }}>
        {opciones.map((o) => (
          <label key={o.id} className={estilos.opcion} htmlFor={`${nombre}-${o.id}`}>
            <input
              id={`${nombre}-${o.id}`}
              type="radio"
              name={nombre}
              value={o.id}
              checked={valor === o.id}
              disabled={o.deshabilitada}
              onChange={() => alCambiar(o.id)}
            />
            <span className={estilos.opcionNombre}>{t(o.nombre)}</span>
            {o.detalle && <span className={estilos.opcionDetalle}>{t(o.detalle)}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
