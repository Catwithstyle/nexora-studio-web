import { tiktok, whatsapp } from "../../data/sitio.js";
import { useT } from "../../preferencias/contexto.js";
import { Acciones } from "../Acciones/Acciones.jsx";
import { Boton } from "../Boton/Boton.jsx";
import { BotonWhatsApp } from "../Boton/BotonWhatsApp.jsx";
import { Revelar } from "../Revelar/Revelar.jsx";
import estilos from "./Contacto.module.css";

export function Contacto() {
  const t = useT();
  return (
    <section className={estilos.contacto} id="contacto" aria-labelledby="titulo-contacto">
      <span className={estilos.sol} aria-hidden="true" />
      <Revelar className={estilos.contenido}>
        <h2 id="titulo-contacto">{t("¿Cuál quieres para tu negocio?", "Which one do you want for your business?")}</h2>
        <p>
          WhatsApp {whatsapp.visible} · TikTok @{tiktok.usuario}
        </p>
        <Acciones centrado>
          <BotonWhatsApp />
          <Boton href={tiktok.url} externo variante="borde">
            {t("Ver mi TikTok", "See my TikTok")}
          </Boton>
        </Acciones>
      </Revelar>
    </section>
  );
}
