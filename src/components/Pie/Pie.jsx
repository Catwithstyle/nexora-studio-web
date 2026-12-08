import { marca, pais, tiktok, whatsapp } from "../../data/sitio.js";
import { usePreferencias, useT } from "../../preferencias/contexto.js";
import estilos from "./Pie.module.css";

// Fecha del último build (la pone vite.config.js). Sirve para que se vea cuándo se actualizó la página.
const actualizada = new Date(import.meta.env.VITE_FECHA_BUILD || Date.now());

export function Pie() {
  const t = useT();
  const { locale } = usePreferencias();
  const fecha = actualizada.toLocaleDateString(locale, { year: "numeric", month: "long" });

  return (
    <footer className={estilos.pie}>
      <nav className={estilos.enlaces} aria-label={t("Información", "Information")}>
        <a href="/nosotros.html">{t("Sobre nosotros", "About us")}</a>
        <a href="#contacto">{t("Contacto", "Contact")}</a>
        <a href="/privacidad.html">{t("Privacidad", "Privacy")}</a>
        <a href="/terminos.html">{t("Términos", "Terms")}</a>
        <a href={`https://wa.me/${whatsapp.numero}`} rel="noopener">
          WhatsApp
        </a>
        <a href={tiktok.url} rel="noopener">
          TikTok
        </a>
      </nav>
      <p className={estilos.aviso}>
        {t(
          "Los negocios, precios, médicos y personas de los demos son de ejemplo. No son reales ni se pueden reservar.",
          "The businesses, prices, doctors and people in the demos are examples. They are not real and cannot be booked.",
        )}
      </p>
      <p>
        © {actualizada.getFullYear()} {marca}. {t("Hecho en", "Made in")} {t(pais)}.{" "}
        <time dateTime={actualizada.toISOString().slice(0, 10)}>
          {t("Actualizado", "Updated")}: {fecha}
        </time>
      </p>
    </footer>
  );
}
