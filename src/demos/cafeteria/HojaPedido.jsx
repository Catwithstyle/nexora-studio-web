import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { cordobas } from "../../lib/formato.js";
import { Campo } from "../comunes/Campo.jsx";
import { Contador } from "../comunes/Contador.jsx";
import { GrupoOpciones } from "../comunes/GrupoOpciones.jsx";
import { Resumen } from "../comunes/Resumen.jsx";
import ui from "../comunes/ui.module.css";
import { entregas } from "./datos.js";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoCafeteria.module.css";

export function HojaPedido({ carrito, alConfirmar }) {
  const [entrega, setEntrega] = useState(entregas[0].id);
  const [nombre, setNombre] = useState("");
  const [intento, setIntento] = useState(false);
  const t = useT();

  if (carrito.cantidad === 0) return <p className={estilos.vacio}>{t("Tu pedido está vacío.", "Your order is empty.")}</p>;

  const opcion = entregas.find((e) => e.id === entrega);
  const total = carrito.subtotal + opcion.costo;
  const error = intento && !nombre.trim() ? t("Escribe tu nombre para el pedido.", "Type your name for the order.") : "";

  function confirmar(e) {
    e.preventDefault();
    setIntento(true);
    if (!nombre.trim()) return;
    alConfirmar({ nombre: nombre.trim(), entrega: opcion, total, lineas: carrito.lineas });
  }

  return (
    <form onSubmit={confirmar} noValidate>
      <ul className={estilos.lineas}>
        {carrito.lineas.map((l) => (
          <li key={l.clave} className={estilos.linea}>
            <Foto nombre={l.foto} tam="48px" alt="" width="48" height="48" />
            <span className={estilos.lineaTexto}>
              <strong>{t(l.nombre)}</strong>
              {l.detalle && <span className={estilos.lineaDetalle}>{t(l.detalle)}</span>}
            </span>
            <span>{cordobas(l.precio * l.cantidad)}</span>
            <span className={estilos.lineaControles}>
              <Contador
                valor={l.cantidad}
                alCambiar={(n) => carrito.cambiarCantidad(l.clave, n)}
                max={10}
                etiqueta={`${t("Cantidad de", "Quantity of")} ${t(l.nombre)}`}
              />
            </span>
          </li>
        ))}
      </ul>
      <GrupoOpciones etiqueta={t("Entrega", "Delivery")} opciones={entregas} valor={entrega} alCambiar={setEntrega} />
      <Campo
        etiqueta={t("Tu nombre", "Your name")}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        autoComplete="name"
        error={error}
      />
      <div className={estilos.cierre}>
        <Resumen
          filas={[
            { etiqueta: t("Productos", "Items"), monto: carrito.subtotal },
            { etiqueta: t("Entrega", "Delivery"), monto: opcion.costo || t("Gratis", "Free") },
          ]}
          total={total}
        />
        <button type="submit" className={ui.principal}>
          {t("Confirmar pedido", "Place order")} · {cordobas(total)}
        </button>
      </div>
    </form>
  );
}
