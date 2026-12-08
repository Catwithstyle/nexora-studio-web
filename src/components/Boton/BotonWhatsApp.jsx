import { useT } from "../../preferencias/contexto.js";
import { enlaceWhatsapp, mensajes } from "../../lib/whatsapp.js";
import { Boton } from "./Boton.jsx";

export function BotonWhatsApp({ mensaje, children, ...resto }) {
  const t = useT();
  return (
    <Boton href={enlaceWhatsapp(mensaje ?? mensajes.cotizar(t))} externo {...resto}>
      {children ?? t("Escribir por WhatsApp", "Message on WhatsApp")}
    </Boton>
  );
}
