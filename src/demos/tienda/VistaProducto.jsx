import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { cordobas } from "../../lib/formato.js";
import { GrupoOpciones } from "../comunes/GrupoOpciones.jsx";
import ui from "../comunes/ui.module.css";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoTienda.module.css";

export function VistaProducto({ producto, alAgregar, tituloRef }) {
  const [talla, setTalla] = useState("");
  const t = useT();
  const opciones = Object.entries(producto.tallas).map(([x, hay]) => ({ id: x, nombre: x, deshabilitada: !hay }));
  const agotadas = opciones.filter((o) => o.deshabilitada).map((o) => o.id);

  return (
    <>
      <Foto className={estilos.fotoProducto} nombre={producto.foto} tam="300px" alt={t(producto.nombre)} width="600" height="800" />
      <div className={estilos.detalle}>
        <p ref={tituloRef} tabIndex={-1} className={estilos.detalleNombre}>
          {t(producto.nombre)}
        </p>
        <p className={estilos.detallePrecio}>{cordobas(producto.precio)}</p>
        <GrupoOpciones etiqueta={t("Talla", "Size")} opciones={opciones} valor={talla} alCambiar={setTalla} columnas={4} />
        {agotadas.length > 0 && <p className={estilos.agotadas}>
            {t("Agotada", "Sold out")}: {agotadas.join(", ")}
          </p>}
        <button
          type="button"
          className={ui.principal}
          disabled={!talla}
          onClick={() =>
            alAgregar({
              clave: `${producto.id}-${talla}`,
              nombre: producto.nombre,
              detalle: { es: `Talla ${talla}`, en: `Size ${talla}` },
              precio: producto.precio,
              cantidad: 1,
              foto: producto.foto,
            })
          }
        >
          {talla ? t("Agregar a la bolsa", "Add to bag") : t("Elige tu talla", "Choose your size")}
        </button>
      </div>
    </>
  );
}
