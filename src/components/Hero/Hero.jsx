import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { pais } from "../../data/sitio.js";
import { demos } from "../../demos/index.js";
import { useInclinacion } from "../../hooks/useInclinacion.js";
import { useRotacion } from "../../hooks/useRotacion.js";
import { useT } from "../../preferencias/contexto.js";
import { Acciones } from "../Acciones/Acciones.jsx";
import { Boton } from "../Boton/Boton.jsx";
import { BotonWhatsApp } from "../Boton/BotonWhatsApp.jsx";
import { Telefono } from "../Telefono/Telefono.jsx";
import { SelectorDemos } from "./SelectorDemos.jsx";
import { SolDelLago } from "./SolDelLago.jsx";
import estilos from "./Hero.module.css";

const INTERVALO = 5000;
const lineasTitular = [
  { es: "Tu negocio", en: "Your business" },
  { es: "merece", en: "deserves" },
  { es: "verse así.", en: "to look like this." },
];
const suave = [0.22, 1, 0.36, 1];

export function Hero() {
  const reducir = useReducedMotion();
  const t = useT();
  const animar = !reducir;
  const seccion = useRef(null);
  // Fuera de pantalla no tiene sentido cambiar de demo: solo gasta batería y traba el scroll
  const enPantalla = useInView(seccion, { amount: 0.2 });
  const rotacion = useRotacion(demos.length, INTERVALO, { desactivada: reducir || !enPantalla });
  const inclinacion = useInclinacion({ desactivada: reducir });

  const demo = demos[rotacion.actual];
  const Demo = demo.Componente;

  return (
    <section
      className={estilos.hero}
      id="inicio"
      aria-labelledby="titulo-hero"
      onPointerMove={inclinacion.alMover}
      onPointerLeave={inclinacion.alSalir}
    >
      <div>
        <h1 id="titulo-hero" className={estilos.titulo}>
          {lineasTitular.map((linea, i) => (
            <span className={estilos.linea} key={linea.es}>
              <motion.span
                initial={animar ? { y: "110%" } : false}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: suave }}
              >
                {t(linea)}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className={estilos.bajada}
          initial={animar ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          {t(
            `Páginas web para negocios en ${t(pais)}. Elige un estilo y lo hablamos por WhatsApp.`,
            `Websites for businesses in ${t(pais)}. Pick a style and we talk it over on WhatsApp.`,
          )}
        </motion.p>
        <motion.div
          initial={animar ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <Acciones>
            <BotonWhatsApp>{t("Cotizar mi página", "Get a quote")}</BotonWhatsApp>
            <Boton href="#estilos" variante="borde">
              {t("Ver los estilos", "See the styles")}
            </Boton>
          </Acciones>
        </motion.div>
      </div>

      <div className={estilos.escena}>
        <SolDelLago animar={animar} />

        {/* Si alguien usa el demo, la rotación se detiene para no cambiárselo en la mano */}
        <motion.div
          className={estilos.telefono}
          style={inclinacion.estilo}
          onFocus={rotacion.pausar}
          onPointerDown={rotacion.pausar}
          onPointerEnter={(e) => e.pointerType === "mouse" && rotacion.retener(true)}
          onPointerLeave={() => rotacion.retener(false)}
          initial={animar ? { y: 120, opacity: 0, rotateZ: -8 } : false}
          animate={{ y: 0, opacity: 1, rotateZ: 0 }}
          transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.35 }}
        >
          <Telefono id="pantalla-hero" pista etiqueta={`Demo: ${t(demo.tipo)}`}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={demo.id}
                className={estilos.capa}
                initial={animar ? { x: "100%" } : { opacity: 0 }}
                animate={animar ? { x: 0 } : { opacity: 1 }}
                exit={animar ? { x: "-35%", opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.5, ease: suave }}
              >
                <Demo />
              </motion.div>
            </AnimatePresence>
          </Telefono>
        </motion.div>

        <SelectorDemos
          demos={demos}
          actual={rotacion.actual}
          girando={rotacion.girando}
          pausado={rotacion.pausado}
          duracion={INTERVALO}
          alElegir={rotacion.elegir}
          alAlternar={rotacion.alternar}
          mostrarPausa={animar}
          animar={animar}
        />
      </div>
    </section>
  );
}
