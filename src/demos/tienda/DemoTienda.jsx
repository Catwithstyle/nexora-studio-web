import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { codigo } from "../../lib/formato.js";
import { Aviso } from "../comunes/Aviso.jsx";
import comunes from "../comunes/comunes.module.css";
import { EtiquetaDemo } from "../comunes/EtiquetaDemo.jsx";
import { Exito } from "../comunes/Exito.jsx";
import { Nota } from "../comunes/Nota.jsx";
import { Resumen } from "../comunes/Resumen.jsx";
import { useAviso } from "../comunes/useAviso.js";
import { useCarrito } from "../comunes/useCarrito.js";
import { useEnfoqueAlCambiar } from "../comunes/useEnfoqueAlCambiar.js";
import ui from "../comunes/ui.module.css";
import { productos, tienda } from "./datos.js";
import { VistaBolsa } from "./VistaBolsa.jsx";
import { VistaInicio } from "./VistaInicio.jsx";
import { VistaProducto } from "./VistaProducto.jsx";
import estilos from "./DemoTienda.module.css";

// Vistas: { nombre: "inicio" } | { nombre: "producto", id } | { nombre: "bolsa" }
export function DemoTienda() {
  const carrito = useCarrito();
  const [vista, setVista] = useState({ nombre: "inicio" });
  const [favoritos, setFavoritos] = useState(() => new Set());
  const [compra, setCompra] = useState(null);
  const [aviso, setAviso] = useAviso();
  const t = useT();
  const tituloRef = useEnfoqueAlCambiar(vista.nombre + (vista.id ?? ""));

  function alternarFavorito(id) {
    setFavoritos((f) => {
      const n = new Set(f);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }

  function agregar(linea) {
    carrito.agregar(linea);
    setAviso({
      es: `${linea.nombre.es} (${linea.detalle.es}) en tu bolsa`,
      en: `${linea.nombre.en} (${linea.detalle.en}) added to your bag`,
    });
  }

  function comprar(datos) {
    setCompra({ ...datos, numero: codigo("MR-") });
    carrito.vaciar();
  }

  if (compra) {
    return (
      <div className={estilos.raiz}>
        <Exito titulo={t("¡Compra exitosa!", "Purchase complete!")}>
          <p className={estilos.numero}>
            {t("Orden", "Order")} {compra.numero} · {t(compra.pago.nombre)}
          </p>
          <Resumen
            filas={[
              ...compra.lineas.map((l) => ({ etiqueta: `${l.cantidad} × ${t(l.nombre)} (${t(l.detalle)})`, monto: l.precio * l.cantidad })),
              { etiqueta: t(compra.envio.nombre), monto: compra.envio.costo || t("Gratis", "Free") },
            ]}
            total={compra.total}
          />
          <Nota>
            {t(
              `En tu tienda real, la orden te llega por WhatsApp para coordinar la entrega con ${compra.nombre}.`,
              `On your real store, the order reaches your WhatsApp so you can arrange delivery with ${compra.nombre}.`,
            )}
          </Nota>
          <button
            type="button"
            className={ui.principal}
            onClick={() => {
              setCompra(null);
              setVista({ nombre: "inicio" });
            }}
          >
            {t("Seguir comprando", "Keep shopping")}
          </button>
        </Exito>
      </div>
    );
  }

  const producto = productos.find((p) => p.id === vista.id);

  return (
    <div className={estilos.raiz}>
      <div className={estilos.cabeza}>
        {vista.nombre === "inicio" ? (
          <div className={estilos.marcaGrupo}>
            <span className={estilos.marca}>{tienda.nombre}</span>
            <EtiquetaDemo />
          </div>
        ) : (
          <button type="button" className={estilos.volver} onClick={() => setVista({ nombre: "inicio" })}>
            ‹ {t("Tienda", "Shop")}
          </button>
        )}
        <button
          type="button"
          className={estilos.bolsa}
          aria-label={t(
            `Bolsa, ${carrito.cantidad} ${carrito.cantidad === 1 ? "artículo" : "artículos"}`,
            `Bag, ${carrito.cantidad} ${carrito.cantidad === 1 ? "item" : "items"}`,
          )}
          onClick={() => setVista({ nombre: "bolsa" })}
        >
          {t("Bolsa", "Bag")}
          <span className={estilos.burbuja} aria-hidden="true">
            {carrito.cantidad}
          </span>
        </button>
      </div>

      <div className={comunes.desplazable} key={vista.nombre + (vista.id ?? "")}>
        {vista.nombre === "inicio" && (
          <VistaInicio favoritos={favoritos} alFavorito={alternarFavorito} alAbrir={(id) => setVista({ nombre: "producto", id })} />
        )}
        {vista.nombre === "producto" && producto && <VistaProducto producto={producto} alAgregar={agregar} tituloRef={tituloRef} />}
        {vista.nombre === "bolsa" && (
          <VistaBolsa carrito={carrito} alSeguir={() => setVista({ nombre: "inicio" })} alComprar={comprar} tituloRef={tituloRef} />
        )}
      </div>

      <Aviso texto={aviso} />
    </div>
  );
}
