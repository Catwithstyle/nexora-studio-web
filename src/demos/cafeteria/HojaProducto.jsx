import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { cordobas } from "../../lib/formato.js";
import { Contador } from "../comunes/Contador.jsx";
import { GrupoOpciones } from "../comunes/GrupoOpciones.jsx";
import ui from "../comunes/ui.module.css";
import { leches, tamanos } from "./datos.js";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoCafeteria.module.css";

const conPrecio = (lista) => lista.map((o) => ({ ...o, detalle: o.extra ? `+ ${cordobas(o.extra)}` : undefined }));

// Contenido de la hoja al tocar un producto. Se monta de nuevo con cada producto,
// así las opciones empiezan limpias.
export function HojaProducto({ producto, alAgregar }) {
  const t = useT();
  const [tamano, setTamano] = useState(tamanos[0].id);
  const [leche, setLeche] = useState(leches[0].id);
  const [cantidad, setCantidad] = useState(1);

  const tam = tamanos.find((x) => x.id === tamano);
  const l = leches.find((x) => x.id === leche);
  const unitario = producto.precio + (producto.personalizable ? tam.extra + l.extra : 0);

  function agregar() {
    // El detalle guarda los dos idiomas para que el carrito siga traducido si el visitante cambia de idioma.
    const detalle = producto.personalizable
      ? {
          es: `${tam.nombre.es} · Leche ${l.nombre.es.toLowerCase()}`,
          en: `${tam.nombre.en} · ${l.nombre.en} milk`,
        }
      : null;
    alAgregar({
      clave: producto.personalizable ? `${producto.id}-${tamano}-${leche}` : producto.id,
      nombre: producto.nombre,
      detalle,
      precio: unitario,
      cantidad,
      foto: producto.foto,
    });
  }

  return (
    <>
      <Foto className={estilos.fotoGrande} nombre={producto.foto} tam="300px" alt="" width="400" height="250" />
      <p className={estilos.descripcion}>{t(producto.descripcion)}</p>
      {producto.personalizable && (
        <>
          <GrupoOpciones etiqueta={t("Tamaño", "Size")} opciones={conPrecio(tamanos)} valor={tamano} alCambiar={setTamano} />
          <GrupoOpciones etiqueta={t("Leche", "Milk")} opciones={conPrecio(leches)} valor={leche} alCambiar={setLeche} columnas={3} />
        </>
      )}
      <div className={estilos.cantidad}>
        <span>{t("Cantidad", "Quantity")}</span>
        <Contador valor={cantidad} alCambiar={setCantidad} min={1} max={10} etiqueta={t("Cantidad", "Quantity")} />
      </div>
      <button type="button" className={ui.principal} onClick={agregar}>
        {t("Agregar", "Add")} · {cordobas(unitario * cantidad)}
      </button>
    </>
  );
}
