// Crea una copia de 300 px de ancho de cada foto (nombre-300.webp) para miniaturas
// y celulares. Correr con `npm run fotos` después de agregar fotos nuevas.
import { readdirSync } from "node:fs";
import sharp from "sharp";

const carpeta = "public/fotos";
for (const archivo of readdirSync(carpeta)) {
  if (!archivo.endsWith(".webp") || archivo.endsWith("-300.webp")) continue;
  const ruta = `${carpeta}/${archivo}`;
  const { width } = await sharp(ruta).metadata();
  if (width <= 300) continue;
  await sharp(ruta).resize({ width: 300 }).webp({ quality: 72 }).toFile(ruta.replace(".webp", "-300.webp"));
}
