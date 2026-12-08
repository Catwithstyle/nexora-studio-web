import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { useT } from "../../preferencias/contexto.js";
import { useEsVistaPrevia } from "../comunes/contextoVista.js";
import { Nota } from "../comunes/Nota.jsx";
import { escenas } from "./datos.js";
import { useReproductor } from "./useReproductor.js";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./ClipSaveTheDate.module.css";

const DURACION = 4000;

// Clip "save the date" de 20 s armado con fotos y texto.
// Con movimiento reducido no arranca solo: la persona lo inicia si quiere.
export function ClipSaveTheDate({ alAbrirInvitacion }) {
  const reducir = useReducedMotion();
  const previa = useEsVistaPrevia();
  const clip = useReproductor(escenas.length, DURACION, { autoplay: !reducir && !previa });
  const [nota, setNota] = useState(false);
  const t = useT();
  const e = escenas[clip.escena];
  const inicioToque = useRef(null);

  // Deslizar hacia arriba (dedo o rueda del mouse) lleva a la invitación, como en una historia.
  function alSoltar(ev) {
    const inicio = inicioToque.current;
    inicioToque.current = null;
    if (inicio !== null && inicio - ev.changedTouches[0].clientY > 50) alAbrirInvitacion();
  }

  return (
    <div
      className={`${estilos.clip} ${clip.reproduciendo ? "" : estilos.pausado}`}
      role="group"
      aria-label={t("Video save the date", "Save-the-date video")}
      onTouchStart={(ev) => (inicioToque.current = ev.touches[0].clientY)}
      onTouchEnd={alSoltar}
      onWheel={(ev) => ev.deltaY > 40 && alAbrirInvitacion()}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={clip.escena}
          className={`${estilos.escena} ${clip.escena % 2 ? estilos.alterna : ""}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Foto className={estilos.foto} nombre={e.foto} tam="300px" alt={t(e.alt)} width="600" height="800" />
          <div className={estilos.velo} />
          <p className={`${estilos.texto} ${estilos[e.estilo]}`}>
            {t(e.lineas).map((linea, i) => (
              <span key={linea} style={{ animationDelay: `${0.25 + i * 0.22}s` }}>
                {linea}
              </span>
            ))}
            {e.pie && (
              <span className={estilos.pie} style={{ animationDelay: "0.9s" }}>
                {t(e.pie)}
              </span>
            )}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className={estilos.segmentos} aria-hidden="true">
        {escenas.map((x, i) => (
          <span key={x.foto + i} className={estilos.segmento}>
            <span style={{ transform: `scaleX(${i < clip.escena ? 1 : i === clip.escena ? clip.progreso : 0})` }} />
          </span>
        ))}
      </div>

      {nota && (
        <div className={estilos.notaClip}>
          <Nota>
            {t(
              "Te entregamos este clip como video vertical, listo para tus estados de WhatsApp.",
              "You get this clip as a vertical video, ready for your WhatsApp status.",
            )}
          </Nota>
        </div>
      )}

      <div className={estilos.controles}>
        {clip.fin ? (
          <>
            <button type="button" className={`${estilos.boton} ${estilos.botonClaro}`} onClick={clip.reiniciar}>
              {t("Ver otra vez", "Watch again")}
            </button>
            <button type="button" className={estilos.boton} onClick={alAbrirInvitacion}>
              {t("Ver invitación", "See invitation")}
            </button>
          </>
        ) : (
          <>
            <button type="button" className={`${estilos.boton} ${estilos.botonClaro}`} onClick={clip.alternar}>
              {clip.reproduciendo ? t("Pausar", "Pause") : t("Reproducir", "Play")}
            </button>
            <button type="button" className={estilos.boton} aria-pressed={nota} onClick={() => setNota((v) => !v)}>
              {t("Compartir", "Share")}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
