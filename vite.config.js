import { createHash } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
import process from "node:process";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { paginas } from "./paginas/contenido.mjs";
import { pagina } from "./paginas/plantilla.mjs";

const hoy = new Date().toISOString().slice(0, 10);

// Todo lo que depende de la dirección pública del sitio (SITIO_URL en .env, o la que Netlify
// pone sola en URL): enlace canónico, og:url, og:image, sitemap.xml, robots.txt y llms.txt.
// También arma las páginas de texto y el archivo _headers de Netlify.
function seo(url) {
  let hashScript = "";
  let salida = "dist";

  return {
    name: "nexora-seo",
    configResolved(config) {
      salida = config.build.outDir;
    },
    transformIndexHtml: {
      order: "post",
      handler(html) {
        // La huella del script en línea va en la política de seguridad (_headers)
        const script = html.match(/<script>([\s\S]*?)<\/script>/);
        if (script) hashScript = createHash("sha256").update(script[1]).digest("base64");

        const etiquetas = [
          // La foto del café es lo más grande que se ve al abrir: se pide antes que todo lo demás
          `<link rel="preload" as="image" href="/fotos/cafe-local.webp" imagesrcset="/fotos/cafe-local-300.webp 300w, /fotos/cafe-local.webp 600w" imagesizes="300px" fetchpriority="high" />`,
          `<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />`,
          `<meta property="article:modified_time" content="${hoy}" />`,
        ];
        if (url) {
          etiquetas.push(`<link rel="canonical" href="${url}/" />`, `<meta property="og:url" content="${url}/" />`);
          if (existsSync("public/og.jpg")) {
            etiquetas.push(
              `<meta property="og:image" content="${url}/og.jpg" />`,
              `<meta property="og:image:type" content="image/jpeg" />`,
              `<meta property="og:image:width" content="1200" />`,
              `<meta property="og:image:height" content="630" />`,
              `<meta property="og:image:alt" content="Nexora Studio: Tu negocio merece verse así. Páginas web para negocios en Nicaragua" />`,
              `<meta name="twitter:image" content="${url}/og.jpg" />`,
            );
          }
        }
        return html
          .replace("</head>", `    ${etiquetas.join("\n    ")}\n  </head>`)
          .replace('"dateModified": ""', `"dateModified": "${hoy}"`);
      },
    },
    generateBundle() {
      const archivo = (fileName, source) => this.emitFile({ type: "asset", fileName, source });

      for (const p of paginas) {
        archivo(p.ruta, pagina({ url, ruta: p.ruta, titulo: p.titulo, descripcion: p.descripcion, cuerpo: p.cuerpo(hoy) }));
      }

      const base = url || "";
      archivo(
        "llms.txt",
        `# Nexora Studio\n\n> Páginas web para negocios en Nicaragua. Demos que funcionan (cafetería, invitación de boda, tienda de ropa, citas médicas, menú con QR, portafolio y presentación de negocio). Se cotiza por WhatsApp: +505 7893 7953.\n\n## Páginas\n\n- [Inicio](${base}/): demos y estilos\n- [Sobre nosotros](${base}/nosotros.html): quiénes somos y cómo trabajamos\n- [Privacidad](${base}/privacidad.html)\n- [Términos](${base}/terminos.html)\n\n## Contacto\n\n- WhatsApp: https://wa.me/50578937953\n- TikTok: https://www.tiktok.com/@nexorastudiodev\n`,
      );

      if (!url) return;
      const direcciones = ["", ...paginas.map((p) => p.ruta)];
      archivo(
        "sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${direcciones
          .map((d) => `  <url><loc>${url}/${d}</loc><lastmod>${hoy}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`,
      );
      archivo("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n# Resumen para asistentes de IA: ${url}/llms.txt\n`);
    },
    // _headers se escribe al final porque necesita la huella del script de index.html
    closeBundle() {
      const politica = [
        "default-src 'self'",
        `script-src 'self' 'sha256-${hashScript}'`,
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join("; ");
      writeFileSync(
        `${salida}/_headers`,
        `# Netlify. Lo genera vite.config.js: no editar a mano dentro de dist.
/*
  Content-Security-Policy: ${politica}
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()

# Los archivos de /assets llevan una huella en el nombre, así que se pueden guardar un año.
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/fotos/*
  Cache-Control: public, max-age=604800
`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const url = (env.SITIO_URL || process.env.URL || "").replace(/\/$/, "");
  return {
    plugins: [react(), seo(url)],
    define: { "import.meta.env.VITE_FECHA_BUILD": JSON.stringify(hoy) },
  };
});
