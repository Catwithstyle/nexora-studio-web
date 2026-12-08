import { useState } from "react";
import { cordobas } from "../../lib/formato.js";
import { useT } from "../../preferencias/contexto.js";
import { Campo } from "../comunes/Campo.jsx";
import { Contador } from "../comunes/Contador.jsx";
import { Resumen } from "../comunes/Resumen.jsx";
import ui from "../comunes/ui.module.css";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoMenu.module.css";

export function HojaOrden({ orden, alEnviar }) {
  const t = useT();
  const [nota, setNota] = useState("");

  if (orden.cantidad === 0) return <p className={estilos.vacio}>{t("Tu orden está vacía.", "Your order is empty.")}</p>;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alEnviar(nota.trim());
      }}
    >
      <ul className={estilos.lineas}>
        {orden.lineas.map((l) => (
          <li key={l.clave} className={estilos.linea}>
            <Foto nombre={l.foto} tam="48px" alt="" width="48" height="48" />
            <span className={estilos.lineaNombre}>
              <strong>{t(l.nombre)}</strong>
              <span>{cordobas(l.precio * l.cantidad)}</span>
            </span>
            <Contador
              valor={l.cantidad}
              alCambiar={(n) => orden.cambiarCantidad(l.clave, n)}
              max={10}
              etiqueta={`${t("Cantidad de", "Quantity of")} ${t(l.nombre)}`}
            />
          </li>
        ))}
      </ul>
      <Campo
        etiqueta={t("Nota para cocina (opcional)", "Note for the kitchen (optional)")}
        placeholder={t("Ej.: sin cebolla", "E.g. no onion")}
        value={nota}
        maxLength={80}
        onChange={(e) => setNota(e.target.value)}
      />
      <div className={estilos.cierre}>
        <Resumen filas={[]} total={orden.subtotal} />
        <button type="submit" className={ui.principal}>
          {t("Enviar a cocina", "Send to kitchen")}
        </button>
      </div>
    </form>
  );
}
