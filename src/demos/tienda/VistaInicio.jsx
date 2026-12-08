import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { cordobas } from "../../lib/formato.js";
import { Corazon } from "./Corazon.jsx";
import { filtros, productos, tienda } from "./datos.js";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoTienda.module.css";

export function VistaInicio({ favoritos, alFavorito, alAbrir }) {
  const [filtro, setFiltro] = useState("todo");
  const t = useT();
  const visibles = productos.filter((p) => filtro === "todo" || p.categoria === filtro);

  return (
    <>
      <div className={estilos.banner}>
        <Foto nombre={tienda.portada} tam="300px" alt="" width="600" height="800" />
        <div className={estilos.bannerTexto}>
          <p className={estilos.bannerTitulo}>{t("Colección de verano", "Summer collection")}</p>
          <button type="button" className={estilos.bannerBoton} onClick={() => setFiltro("vestidos")}>
            {t("Ver vestidos", "See dresses")}
          </button>
        </div>
      </div>
      <div className={estilos.filtros} role="group" aria-label={t("Filtrar", "Filter")}>
        {filtros.map((f) => (
          <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}>
            {t(f.nombre)}
          </button>
        ))}
      </div>
      <ul className={estilos.rejilla}>
        {visibles.map((p) => (
          <li key={p.id} className={estilos.tarjeta}>
            <button type="button" className={estilos.abrir} onClick={() => alAbrir(p.id)}>
              <Foto nombre={p.foto} tam="140px" alt="" width="300" height="400" perezosa />
              <span className={estilos.nombre}>{t(p.nombre)}</span>
              <span className={estilos.precio}>{cordobas(p.precio)}</span>
            </button>
            <button
              type="button"
              className={estilos.favorito}
              aria-pressed={favoritos.has(p.id)}
              aria-label={t(`Guardar ${p.nombre.es} en favoritos`, `Save ${p.nombre.en} to favorites`)}
              onClick={() => alFavorito(p.id)}
            >
              <Corazon />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
