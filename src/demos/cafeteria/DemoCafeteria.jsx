import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { codigo, cordobas } from "../../lib/formato.js";
import { Aviso } from "../comunes/Aviso.jsx";
import comunes from "../comunes/comunes.module.css";
import { EtiquetaDemo } from "../comunes/EtiquetaDemo.jsx";
import { Exito } from "../comunes/Exito.jsx";
import { useEsVistaPrevia } from "../comunes/contextoVista.js";
import { Hoja } from "../comunes/Hoja.jsx";
import { Nota } from "../comunes/Nota.jsx";
import { Resumen } from "../comunes/Resumen.jsx";
import { useAviso } from "../comunes/useAviso.js";
import { useCarrito } from "../comunes/useCarrito.js";
import ui from "../comunes/ui.module.css";
import { categorias, negocio, productos } from "./datos.js";
import { HojaPedido } from "./HojaPedido.jsx";
import { HojaProducto } from "./HojaProducto.jsx";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoCafeteria.module.css";

export function DemoCafeteria() {
  const carrito = useCarrito();
  const [categoria, setCategoria] = useState(categorias[0].id);
  const [productoAbierto, setProductoAbierto] = useState(null);
  const [pedidoAbierto, setPedidoAbierto] = useState(false);
  const [confirmado, setConfirmado] = useState(null);
  const [aviso, setAviso] = useAviso();
  const t = useT();
  const previa = useEsVistaPrevia();

  function agregar(linea) {
    carrito.agregar(linea);
    setProductoAbierto(null);
    setAviso({
      es: `${linea.cantidad} ${linea.nombre.es} en tu pedido`,
      en: `${linea.cantidad} ${linea.nombre.en} added to your order`,
    });
  }

  function confirmar(pedido) {
    setConfirmado({ ...pedido, numero: codigo("#") });
    setPedidoAbierto(false);
    carrito.vaciar();
  }

  if (confirmado) {
    return (
      <div className={estilos.raiz}>
        <Exito titulo={t("¡Pedido confirmado!", "Order confirmed!")}>
          <p className={estilos.pedidoNumero}>
            {t("Pedido", "Order")} {confirmado.numero} {t("a nombre de", "for")} {confirmado.nombre}
          </p>
          <Resumen
            filas={[
              ...confirmado.lineas.map((l) => ({ etiqueta: `${l.cantidad} × ${t(l.nombre)}`, monto: l.precio * l.cantidad })),
              { etiqueta: t(confirmado.entrega.nombre), monto: confirmado.entrega.costo || t("Gratis", "Free") },
            ]}
            total={confirmado.total}
          />
          <Nota>
            {t(
              "En tu página real, este pedido te llega completo a tu WhatsApp.",
              "On your real site, the full order arrives on your WhatsApp.",
            )}
          </Nota>
          <button type="button" className={ui.principal} onClick={() => setConfirmado(null)}>
            {t("Hacer otro pedido", "Place another order")}
          </button>
        </Exito>
      </div>
    );
  }

  const visibles = productos.filter((p) => p.categoria === categoria);
  const producto = productos.find((p) => p.id === productoAbierto);
  const hojaAbierta = !!producto || pedidoAbierto;

  return (
    <div className={estilos.raiz}>
      <div className={comunes.desplazable} inert={hojaAbierta}>
        <div className={estilos.portada}>
          {/* Es la primera foto que se ve en la portada de la página: se pide antes que las demás */}
          <Foto nombre={negocio.portada} tam="300px" alt="" width="450" height="300" fetchPriority={previa ? "auto" : "high"} />
          <EtiquetaDemo className={estilos.etiqueta} />
          <p className={estilos.nombre}>{negocio.nombre}</p>
          <p className={estilos.lema}>{t(negocio.lema)}</p>
          <p className={estilos.abierto}>{t(negocio.horario)}</p>
        </div>
        <div className={estilos.pestanas} role="tablist" aria-label={t("Categorías", "Categories")}>
          {categorias.map((c) => (
            <button key={c.id} type="button" role="tab" aria-selected={categoria === c.id} onClick={() => setCategoria(c.id)}>
              {t(c.nombre)}
            </button>
          ))}
        </div>
        <ul className={estilos.rejilla} aria-label={t(categorias.find((c) => c.id === categoria).nombre)}>
          {visibles.map((p) => (
            <li key={p.id}>
              <button type="button" className={estilos.tarjeta} onClick={() => setProductoAbierto(p.id)}>
                <Foto nombre={p.foto} tam="130px" alt="" width="250" height="250" />
                <span className={estilos.tarjetaNombre}>{t(p.nombre)}</span>
                <span className={estilos.tarjetaPrecio}>{cordobas(p.precio)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {carrito.cantidad > 0 && (
          <motion.div
            className={ui.barraPie}
            inert={hojaAbierta}
            initial={{ y: 70 }}
            animate={{ y: 0 }}
            exit={{ y: 70 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
          >
            <button type="button" className={`${ui.principal} ${estilos.barraCarrito}`} onClick={() => setPedidoAbierto(true)}>
              <span>
                <span className={estilos.contadorCarrito}>{carrito.cantidad}</span>
                {t("Ver pedido", "View order")}
              </span>
              <span>{cordobas(carrito.subtotal)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Aviso texto={aviso} />

      <Hoja abierta={!!producto} alCerrar={() => setProductoAbierto(null)} titulo={producto ? t(producto.nombre) : ""}>
        {producto && <HojaProducto key={producto.id} producto={producto} alAgregar={agregar} />}
      </Hoja>

      <Hoja abierta={pedidoAbierto} alCerrar={() => setPedidoAbierto(false)} titulo={t("Tu pedido", "Your order")}>
        <HojaPedido carrito={carrito} alConfirmar={confirmar} />
      </Hoja>
    </div>
  );
}
