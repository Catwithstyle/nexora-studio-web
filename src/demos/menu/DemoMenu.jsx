import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { codigo, cordobas } from "../../lib/formato.js";
import { useT } from "../../preferencias/contexto.js";
import { Aviso } from "../comunes/Aviso.jsx";
import comunes from "../comunes/comunes.module.css";
import { EtiquetaDemo } from "../comunes/EtiquetaDemo.jsx";
import { Exito } from "../comunes/Exito.jsx";
import { Hoja } from "../comunes/Hoja.jsx";
import { Nota } from "../comunes/Nota.jsx";
import { Resumen } from "../comunes/Resumen.jsx";
import { useAviso } from "../comunes/useAviso.js";
import { useCarrito } from "../comunes/useCarrito.js";
import ui from "../comunes/ui.module.css";
import { etiquetas, negocio, platos, secciones } from "./datos.js";
import { HojaOrden } from "./HojaOrden.jsx";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoMenu.module.css";

// Menú de mesa: se abre con el QR, el cliente suma platos a su orden y la manda a cocina.
export function DemoMenu() {
  const t = useT();
  const orden = useCarrito();
  const [seccion, setSeccion] = useState(secciones[0].id);
  const [hojaAbierta, setHojaAbierta] = useState(false);
  const [enviada, setEnviada] = useState(null);
  const [aviso, setAviso] = useAviso();

  function sumar(plato) {
    orden.agregar({ clave: plato.id, nombre: plato.nombre, precio: plato.precio, cantidad: 1, foto: plato.foto });
    setAviso({ es: `${plato.nombre.es} en tu orden`, en: `${plato.nombre.en} added to your order` });
  }

  function llamarMesero() {
    setAviso({ es: `El mesero va a la mesa ${negocio.mesa}`, en: `A waiter is coming to table ${negocio.mesa}` });
  }

  function enviar(nota) {
    setEnviada({ lineas: orden.lineas, total: orden.subtotal, nota, numero: codigo("#") });
    setHojaAbierta(false);
    orden.vaciar();
  }

  if (enviada) {
    return (
      <div className={estilos.raiz}>
        <Exito titulo={t("¡Orden enviada a cocina!", "Order sent to the kitchen!")}>
          <p className={estilos.numero}>
            {t("Mesa", "Table")} {negocio.mesa} · {t("Orden", "Order")} {enviada.numero}
          </p>
          <Resumen
            filas={enviada.lineas.map((l) => ({ etiqueta: `${l.cantidad} × ${t(l.nombre)}`, monto: l.precio * l.cantidad }))}
            total={enviada.total}
          />
          {enviada.nota && (
            <p className={estilos.notaCocina}>
              {t("Nota para cocina", "Kitchen note")}: “{enviada.nota}”
            </p>
          )}
          <Nota>
            {t(
              "En tu menú real, la orden llega a la cocina o a tu WhatsApp con el número de mesa.",
              "On your real menu, the order reaches the kitchen or your WhatsApp with the table number.",
            )}
          </Nota>
          <button type="button" className={ui.principal} onClick={() => setEnviada(null)}>
            {t("Pedir algo más", "Order something else")}
          </button>
        </Exito>
      </div>
    );
  }

  const visibles = platos.filter((p) => p.seccion === seccion);
  const cantidadDe = (id) => orden.lineas.find((l) => l.clave === id)?.cantidad ?? 0;

  return (
    <div className={estilos.raiz}>
      <div className={comunes.desplazable} inert={hojaAbierta}>
        <div className={estilos.portada}>
          <Foto nombre={negocio.portada} tam="300px" alt="" width="600" height="400" />
          <div className={estilos.portadaFila}>
            <EtiquetaDemo />
            <span className={estilos.mesa}>
              {t("Mesa", "Table")} {negocio.mesa}
            </span>
          </div>
          <p className={estilos.nombre}>{negocio.nombre}</p>
          <p className={estilos.lema}>{t(negocio.lema)}</p>
        </div>

        <div className={estilos.pestanas} role="tablist" aria-label={t("Secciones del menú", "Menu sections")}>
          {secciones.map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={seccion === s.id} onClick={() => setSeccion(s.id)}>
              {t(s.nombre)}
            </button>
          ))}
        </div>

        <ul className={estilos.lista} aria-label={t(secciones.find((s) => s.id === seccion).nombre)}>
          {visibles.map((p) => {
            const n = cantidadDe(p.id);
            return (
              <li key={p.id} className={estilos.plato}>
                <Foto nombre={p.foto} tam="80px" alt="" width="160" height="160" perezosa />
                <div className={estilos.platoTexto}>
                  <p className={estilos.platoNombre}>{t(p.nombre)}</p>
                  <p className={estilos.platoDescripcion}>{t(p.descripcion)}</p>
                  <div className={estilos.platoPie}>
                    <span className={estilos.precio}>{cordobas(p.precio)}</span>
                    {p.etiqueta && <span className={estilos.etiquetaPlato}>{t(etiquetas[p.etiqueta])}</span>}
                  </div>
                </div>
                <button
                  type="button"
                  className={estilos.sumar}
                  onClick={() => sumar(p)}
                  aria-label={`${t("Agregar", "Add")} ${t(p.nombre)}${n ? `, ${n} ${t("en tu orden", "in your order")}` : ""}`}
                >
                  {n > 0 ? <span className={estilos.cuenta}>{n}</span> : "+"}
                </button>
              </li>
            );
          })}
        </ul>

        <button type="button" className={estilos.mesero} onClick={llamarMesero}>
          {t("Llamar al mesero", "Call the waiter")}
        </button>
      </div>

      <AnimatePresence>
        {orden.cantidad > 0 && (
          <motion.div
            className={ui.barraPie}
            inert={hojaAbierta}
            initial={{ y: 70 }}
            animate={{ y: 0 }}
            exit={{ y: 70 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
          >
            <button type="button" className={`${ui.principal} ${estilos.barraOrden}`} onClick={() => setHojaAbierta(true)}>
              <span>
                {t("Mi orden", "My order")} · {orden.cantidad}
              </span>
              <span>{cordobas(orden.subtotal)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Aviso texto={aviso} />

      <Hoja abierta={hojaAbierta} alCerrar={() => setHojaAbierta(false)} titulo={t("Mi orden", "My order")}>
        <HojaOrden orden={orden} alEnviar={enviar} />
      </Hoja>
    </div>
  );
}
