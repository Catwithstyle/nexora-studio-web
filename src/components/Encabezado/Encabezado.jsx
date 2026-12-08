import { marca } from "../../data/sitio.js";
import { useT, usePreferencias } from "../../preferencias/contexto.js";
import { BotonWhatsApp } from "../Boton/BotonWhatsApp.jsx";
import estilos from "./Encabezado.module.css";

export function Encabezado() {
  const { tema, idioma, cambiarTema, cambiarIdioma } = usePreferencias();
  const t = useT();
  const claro = tema === "claro";

  const enlaces = [
    { href: "#estilos", texto: t("Estilos", "Styles") },
    { href: "#a-tu-medida", texto: t("A tu medida", "Made for you") },
    { href: "#contacto", texto: t("Contacto", "Contact") },
  ];

  return (
    <header className={estilos.caja}>
      <nav className={estilos.nav} aria-label={t("Principal", "Main")}>
        <a className={estilos.logo} href="#inicio">
          <span className={estilos.sol} aria-hidden="true" />
          {marca}
        </a>
        <ul className={estilos.enlaces}>
          {enlaces.map((e) => (
            <li key={e.href}>
              <a href={e.href}>{e.texto}</a>
            </li>
          ))}
        </ul>
        <div className={estilos.controles}>
          <button
            type="button"
            className={estilos.control}
            onClick={cambiarIdioma}
            lang={idioma === "en" ? "es" : "en"}
            aria-label={idioma === "en" ? "Ver en español" : "View in English"}
            title={idioma === "en" ? "Ver en español" : "View in English"}
          >
            {idioma === "en" ? "ES" : "EN"}
          </button>
          <button
            type="button"
            className={estilos.control}
            onClick={cambiarTema}
            aria-label={claro ? t("Cambiar a tema oscuro", "Switch to dark theme") : t("Cambiar a tema claro", "Switch to light theme")}
            title={claro ? t("Tema oscuro", "Dark theme") : t("Tema claro", "Light theme")}
          >
            {claro ? <IconoLuna /> : <IconoSol />}
          </button>
          <BotonWhatsApp chico className={estilos.boton} aria-label={t("Escribir por WhatsApp", "Message us on WhatsApp")}>
            <IconoChat />
            <span className={estilos.textoBoton}>WhatsApp</span>
          </BotonWhatsApp>
        </div>
      </nav>
    </header>
  );
}

function IconoSol() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
      </g>
    </svg>
  );
}

function IconoLuna() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor" />
    </svg>
  );
}

function IconoChat() {
  return (
    <svg className={estilos.iconoChat} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M12 3.5c-4.7 0-8.5 3.4-8.5 7.6 0 2.2 1 4.1 2.7 5.5L5.5 20.5l4.1-2.1c.8.2 1.6.3 2.4.3 4.7 0 8.5-3.4 8.5-7.6S16.7 3.5 12 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
