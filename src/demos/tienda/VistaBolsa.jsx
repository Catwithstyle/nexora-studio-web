import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { cordobas } from "../../lib/formato.js";
import { Campo } from "../comunes/Campo.jsx";
import { Contador } from "../comunes/Contador.jsx";
import { GrupoOpciones } from "../comunes/GrupoOpciones.jsx";
import { Resumen } from "../comunes/Resumen.jsx";
import ui from "../comunes/ui.module.css";
import { envios, pagos } from "./datos.js";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoTienda.module.css";

export function VistaBolsa({ carrito, alSeguir, alComprar, tituloRef }) {
  const [envio, setEnvio] = useState(envios[0].id);
  const [pago, setPago] = useState(pagos[0].id);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [intento, setIntento] = useState(false);
  const t = useT();

  const titulo = (
    <p ref={tituloRef} tabIndex={-1} className={estilos.bolsaTitulo}>
      {t("Tu bolsa", "Your bag")}
    </p>
  );

  if (carrito.cantidad === 0) {
    return (
      <div className={estilos.bolsaCuerpo}>
        {titulo}
        <div className={estilos.vacio}>
          <p>{t("Tu bolsa está vacía.", "Your bag is empty.")}</p>
          <button type="button" className={ui.principal} onClick={alSeguir}>
            {t("Ver la tienda", "Browse the shop")}
          </button>
        </div>
      </div>
    );
  }

  const opcionEnvio = envios.find((e) => e.id === envio);
  const total = carrito.subtotal + opcionEnvio.costo;
  const telefonoValido = /^\d{8}$/.test(telefono.replace(/\s/g, ""));
  const errores = {
    nombre: intento && !nombre.trim() ? t("Escribe tu nombre.", "Type your name.") : "",
    telefono: intento && !telefonoValido ? t("Escribe un número de 8 dígitos.", "Enter an 8-digit number.") : "",
  };

  function comprar(e) {
    e.preventDefault();
    setIntento(true);
    if (!nombre.trim() || !telefonoValido) return;
    alComprar({
      nombre: nombre.trim(),
      envio: opcionEnvio,
      pago: pagos.find((p) => p.id === pago),
      total,
      lineas: carrito.lineas,
    });
  }

  return (
    <form className={estilos.bolsaCuerpo} onSubmit={comprar} noValidate>
      {titulo}
      <ul className={estilos.lineas}>
        {carrito.lineas.map((l) => (
          <li key={l.clave} className={estilos.linea}>
            <Foto nombre={l.foto} tam="64px" alt="" width="64" height="84" />
            <div className={estilos.lineaInfo}>
              <div className={estilos.lineaFila}>
                <strong>{t(l.nombre)}</strong>
                <span>{cordobas(l.precio * l.cantidad)}</span>
              </div>
              <span className={estilos.precio}>{t(l.detalle)}</span>
              <Contador
                valor={l.cantidad}
                alCambiar={(n) => carrito.cambiarCantidad(l.clave, n)}
                max={5}
                etiqueta={`${t("Cantidad de", "Quantity of")} ${t(l.nombre)}`}
              />
            </div>
          </li>
        ))}
      </ul>
      <GrupoOpciones etiqueta={t("Entrega", "Delivery")} opciones={envios} valor={envio} alCambiar={setEnvio} />
      <GrupoOpciones etiqueta={t("Pago", "Payment")} opciones={pagos} valor={pago} alCambiar={setPago} />
      <Campo etiqueta={t("Nombre", "Name")} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" error={errores.nombre} />
      <Campo
        etiqueta={t("Teléfono", "Phone")}
        type="tel"
        inputMode="numeric"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
        autoComplete="tel-national"
        error={errores.telefono}
      />
      <div className={estilos.cierre}>
        <Resumen
          filas={[
            { etiqueta: t("Productos", "Items"), monto: carrito.subtotal },
            { etiqueta: t("Entrega", "Delivery"), monto: opcionEnvio.costo || t("Gratis", "Free") },
          ]}
          total={total}
        />
        <button type="submit" className={ui.principal}>
          {t("Finalizar compra", "Check out")} · {cordobas(total)}
        </button>
      </div>
    </form>
  );
}
