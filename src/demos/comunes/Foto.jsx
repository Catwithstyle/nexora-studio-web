import { foto } from "../../lib/fotos.js";
import { useEsVistaPrevia } from "./contextoVista.js";

// Fotos de 300 px de ancho o menos no tienen copia chica (ver scripts/fotos-chicas.mjs).
const sinCopiaChica = new Set(["doc-1", "doc-2", "doc-3"]);

// Imagen de un demo. Ofrece la copia de 300 px para miniaturas y pantallas chicas,
// y en la galería carga diferido porque esas vistas previas están más abajo.
export function Foto({ nombre, tam, perezosa, ...resto }) {
  const previa = useEsVistaPrevia();
  const chica = !sinCopiaChica.has(nombre);
  return (
    <img
      src={foto(nombre)}
      srcSet={chica ? `${foto(`${nombre}-300`)} 300w, ${foto(nombre)} 600w` : undefined}
      sizes={chica ? tam : undefined}
      loading={previa || perezosa ? "lazy" : undefined}
      decoding="async"
      {...resto}
    />
  );
}
