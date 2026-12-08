// Páginas de texto (nosotros, privacidad, términos). vite.config.js las convierte en
// archivos .html dentro de dist. Se escriben aquí para compartir el mismo encabezado y estilo.
export function pagina({ url, ruta, titulo, descripcion, cuerpo }) {
  const canonica = url ? `\n    <link rel="canonical" href="${url}/${ruta}" />` : "";
  return `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${titulo} | Nexora Studio</title>
    <meta name="description" content="${descripcion}" />
    <meta name="author" content="Nexora Studio" />
    <meta name="theme-color" content="#0b1d22" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />${canonica}
    <style>
      :root { color-scheme: dark light; --fondo: #0b1d22; --texto: #f3efe6; --suave: #c9d6d4; --sol: #ffb547; }
      @media (prefers-color-scheme: light) { :root { --fondo: #f3efe6; --texto: #0b1d22; --suave: #3d5458; --sol: #8a5a00; } }
      body { margin: 0; background: var(--fondo); color: var(--texto); font: 1.05rem/1.65 system-ui, sans-serif; }
      header, main, footer { max-width: 680px; margin: 0 auto; padding: 0 20px; }
      header { padding-top: 24px; }
      main { padding-bottom: 32px; }
      footer { padding-bottom: 40px; font-size: 0.9rem; }
      h1 { font-size: 2rem; line-height: 1.15; margin: 24px 0 12px; }
      h2 { font-size: 1.2rem; margin: 32px 0 6px; }
      p, li { color: var(--suave); }
      a { color: var(--sol); text-underline-offset: 3px; }
      a:hover { text-decoration-thickness: 2px; }
      a:active { opacity: 0.7; transform: translateY(1px); }
      a:focus-visible { outline: 3px solid var(--sol); outline-offset: 3px; border-radius: 4px; }
      .volver, footer a { display: inline-flex; align-items: center; min-height: 44px; }
      .fecha { font-size: 0.9rem; }
      hr { border: 0; border-top: 1px solid color-mix(in srgb, var(--texto) 20%, transparent); margin: 40px 0; }
    </style>
  </head>
  <body>
    <header>
      <nav aria-label="Navegación">
        <a class="volver" href="/">← Volver a Nexora Studio</a>
      </nav>
    </header>
    <main>
${cuerpo}
    </main>
    <footer>
      <p>© Nexora Studio · <a href="/nosotros.html">Sobre nosotros</a> · <a href="/privacidad.html">Privacidad</a> · <a href="/terminos.html">Términos</a></p>
    </footer>
  </body>
</html>
`;
}
