// Ruta de una foto guardada en public/fotos. Respeta la base de Vite por si la página
// se publica dentro de una carpeta.
export function foto(nombre) {
  return `${import.meta.env.BASE_URL}fotos/${nombre}.webp`;
}
