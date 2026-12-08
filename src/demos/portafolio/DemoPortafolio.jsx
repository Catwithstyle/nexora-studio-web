import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import comunes from "../comunes/comunes.module.css";
import { EtiquetaDemo } from "../comunes/EtiquetaDemo.jsx";
import { Exito } from "../comunes/Exito.jsx";
import { Hoja } from "../comunes/Hoja.jsx";
import { Nota } from "../comunes/Nota.jsx";
import ui from "../comunes/ui.module.css";
import { autora, filtros, trabajos } from "./datos.js";
import { HojaProyecto } from "./HojaProyecto.jsx";
import { Pieza } from "./Pieza.jsx";
import estilos from "./DemoPortafolio.module.css";

export function DemoPortafolio() {
  const t = useT();
  const reducir = useReducedMotion();
  const [filtro, setFiltro] = useState("todo");
  const [abierto, setAbierto] = useState(null);
  const [contacto, setContacto] = useState(false);
  const [enviado, setEnviado] = useState(null);

  const visibles = trabajos.filter((x) => filtro === "todo" || x.tipo === filtro);
  const indice = visibles.findIndex((x) => x.id === abierto);
  const trabajo = visibles[indice];
  const hojaAbierta = !!trabajo || contacto;

  function enviar(datos) {
    setContacto(false);
    setEnviado(datos);
  }

  if (enviado) {
    return (
      <div className={estilos.raiz}>
        <Exito titulo={t(`¡Gracias, ${enviado.nombre}!`, `Thanks, ${enviado.nombre}!`)}>
          <p className={estilos.centrado}>
            {t(
              `Recibí tu idea de ${t(enviado.tipo.nombre).toLowerCase()}. Te escribo para conversar los detalles.`,
              `I got your ${t(enviado.tipo.nombre).toLowerCase()} idea. I'll write back to talk through the details.`,
            )}
          </p>
          <Nota>
            {t(
              "En tu portafolio real, cada solicitud te llega por WhatsApp o correo con todos los datos.",
              "On your real portfolio, every request reaches your WhatsApp or email with all the details.",
            )}
          </Nota>
          <button type="button" className={ui.secundario} onClick={() => setEnviado(null)}>
            {t("Volver al portafolio", "Back to the portfolio")}
          </button>
        </Exito>
      </div>
    );
  }

  return (
    <div className={estilos.raiz}>
      <div className={comunes.desplazable} inert={hojaAbierta}>
        <div className={estilos.cabeza}>
          <EtiquetaDemo />
          <p className={estilos.nombre}>{autora.nombre}</p>
          <p className={estilos.oficio}>{t(autora.oficio)}</p>
        </div>

        <div className={estilos.filtros} role="group" aria-label={t("Filtrar trabajos", "Filter work")}>
          {filtros.map((f) => (
            <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}>
              {t(f.nombre)}
            </button>
          ))}
        </div>

        <motion.ul className={estilos.rejilla} layout={!reducir}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visibles.map((x) => (
              <motion.li
                key={x.id}
                layout={!reducir}
                initial={reducir ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                <button type="button" className={estilos.abrir} onClick={() => setAbierto(x.id)}>
                  <Pieza trabajo={x} />
                  <span className={estilos.titulo}>{x.titulo}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className={estilos.contacto}>
          <p>{t("¿Tienes un proyecto en mente?", "Got a project in mind?")}</p>
          <button type="button" className={ui.principal} onClick={() => setContacto(true)}>
            {t("Cuéntame tu proyecto", "Tell me about your project")}
          </button>
        </div>
      </div>

      <Hoja abierta={!!trabajo} alCerrar={() => setAbierto(null)} titulo={trabajo?.titulo ?? ""}>
        {trabajo && (
          <div className={estilos.ampliada}>
            <Pieza trabajo={trabajo} grande />
            <p className={estilos.meta}>
              {t(filtros.find((f) => f.id === trabajo.tipo).nombre)} · {trabajo.anio}
            </p>
            <p>{t(trabajo.descripcion)}</p>
            <div className={estilos.navegar}>
              <button type="button" className={ui.secundario} disabled={indice === 0} onClick={() => setAbierto(visibles[indice - 1].id)}>
                ‹ {t("Anterior", "Previous")}
              </button>
              <button
                type="button"
                className={ui.secundario}
                disabled={indice === visibles.length - 1}
                onClick={() => setAbierto(visibles[indice + 1].id)}
              >
                {t("Siguiente", "Next")} ›
              </button>
            </div>
          </div>
        )}
      </Hoja>

      <Hoja abierta={contacto} alCerrar={() => setContacto(false)} titulo={t("Tu proyecto", "Your project")}>
        <HojaProyecto alEnviar={enviar} />
      </Hoja>
    </div>
  );
}
