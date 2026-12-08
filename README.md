# Nexora Studio

Página web de **Nexora Studio**, estudio de diseño de páginas web para negocios en Nicaragua.
La página muestra demos que se pueden tocar (cafetería con pedidos, invitación de boda, tienda de ropa, citas médicas, menú con QR, portafolio y presentación de negocio) y lleva a cotizar por WhatsApp.

**En línea:** https://jade-phoenix-c379b4.netlify.app

## Qué tiene

- 7 demos que funcionan dentro de un celular, en la portada y en la galería "Nuestros estilos".
- Sección "A tu medida" para armar una vista previa con nombre, color, letra y forma, y enviarla por WhatsApp.
- Tema claro y oscuro, y la página completa en español e inglés.
- SEO: título y descripción por idioma, datos estructurados, imagen para compartir, `sitemap.xml`, `robots.txt` y `llms.txt`.
- Páginas de Sobre nosotros, Privacidad y Términos.
- Encabezados de seguridad y caché para Netlify (se generan en el build).

## Tecnologías

- [React 19](https://react.dev) y [Vite](https://vite.dev)
- [Motion](https://motion.dev) para las animaciones, respetando "reducir movimiento" del sistema
- CSS Modules
- Fuentes de [Fontsource](https://fontsource.org): Unbounded, Figtree, Fraunces y Bricolage Grotesque
- Fotos de [Unsplash](https://unsplash.com), con sus créditos en [`public/fotos/CREDITOS.md`](public/fotos/CREDITOS.md)

## Cómo correrlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 22 o más nuevo.

```bash
npm install      # instala lo necesario (solo la primera vez)
npm run dev      # abre la página en http://localhost:5173 y se actualiza al guardar
```

## Comandos

| Comando           | Qué hace                                                          |
| ----------------- | ----------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                                            |
| `npm run build`   | Arma la versión final en `dist/`                                  |
| `npm run preview` | Muestra en el navegador la versión de `dist/`                     |
| `npm run lint`    | Revisa el código con ESLint                                       |
| `npm run fotos`   | Crea las copias de 300 px de las fotos nuevas de `public/fotos`   |

## Estructura

```
src/
  components/    secciones de la página (Hero, Estilos, ATuMedida, Contacto, Pie...)
  demos/         un demo por carpeta; demos/index.js define cuáles salen y en qué orden
  preferencias/  tema e idioma
  data/sitio.js  WhatsApp, TikTok y datos del negocio (se cambian solo aquí)
paginas/         textos de Sobre nosotros, Privacidad y Términos
public/          favicon, imagen para compartir y fotos
scripts/         herramientas (copias chicas de las fotos)
vite.config.js   build, SEO, sitemap, llms.txt y encabezados de Netlify
DESIGN.md        dirección de diseño: colores, tipografía, movimiento
```

### Agregar un demo nuevo

1. Crea una carpeta en `src/demos/` con un `index.js` igual al de los demás.
2. Agrégalo a la lista de `src/demos/index.js`. La portada y la galería lo toman solas.
3. Si usa fotos nuevas, ponlas en `public/fotos` en formato `.webp`, corre `npm run fotos` y anota el crédito en `CREDITOS.md`.

## Publicar

El sitio está en [Netlify](https://www.netlify.com). `netlify.toml` le dice que corra `npm run build` y publique `dist`.

- **Con GitHub conectado:** cada push a `main` se publica solo.
- **A mano:** corre `npm run build` y arrastra la carpeta `dist` en *Deploys* del sitio en Netlify.

La dirección del sitio se toma de la variable `SITIO_URL` (archivo `.env`, ver `.env.example`). Si no existe, se usa la que Netlify pone sola en `URL`.

## Cómo contribuir

Lee [CONTRIBUTING.md](CONTRIBUTING.md): explica cómo nombrar ramas y escribir los commits.

## Contacto

- WhatsApp: [+505 7893 7953](https://wa.me/50578937953)
- TikTok: [@nexorastudiodev](https://www.tiktok.com/@nexorastudiodev)

## Licencia

© Nexora Studio. Todos los derechos reservados. El código se puede ver, pero no copiar ni reutilizar sin permiso. Ver [LICENSE](LICENSE).
