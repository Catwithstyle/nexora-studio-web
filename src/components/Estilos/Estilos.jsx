import { memo, useDeferredValue, useEffect, useRef, useState } from "react";
import { ContextoVistaPrevia } from "../../demos/comunes/contextoVista.js";
import { demos } from "../../demos/index.js";
import { useCarrusel } from "../../hooks/useCarrusel.js";
import { mensajes } from "../../lib/whatsapp.js";
import { useT } from "../../preferencias/contexto.js";
import { BotonWhatsApp } from "../Boton/BotonWhatsApp.jsx";
import { Revelar } from "../Revelar/Revelar.jsx";
import { Telefono } from "../Telefono/Telefono.jsx";
import estilos from "./Estilos.module.css";

// En PC las tarjetas forman una cuadrícula. En celular la misma lista se vuelve
// un carrusel que se desliza con el dedo o con las flechas.
export function Estilos({ alProbar }) {
  const t = useT();
  const fila = useRef(null);
  const carrusel = useCarrusel(fila);
  // Los demos vecinos se cargan con prioridad baja: primero se mueve el carrusel, después se dibujan
  const activaDiferida = useDeferredValue(carrusel.activa);
  const ultima = demos.length - 1;
  const seccion = useRef(null);
  const [cerca, setCerca] = useState(false);

  // Los demos de la galería se cargan cuando la sección está por aparecer, no al abrir la página
  useEffect(() => {
    const el = seccion.current;
    if (!el || cerca) return;
    const observador = new IntersectionObserver((e) => e[0].isIntersecting && setCerca(true), {
      rootMargin: "600px 0px",
    });
    observador.observe(el);
    return () => observador.disconnect();
  }, [cerca]);

  return (
    <section className={estilos.estilos} ref={seccion} id="estilos" aria-labelledby="titulo-estilos">
      <Revelar className={estilos.cabeza}>
        <h2 id="titulo-estilos">{t("Nuestros estilos", "Our styles")}</h2>
        <p>
          {t(
            "Toca cualquier celular para usarlo. Son puntos de partida: el tuyo se hace con tu marca.",
            "Tap any phone to try it. They are starting points: yours is built around your brand.",
          )}
        </p>
      </Revelar>

      <div className={estilos.marco}>
        <ul className={estilos.fila} ref={fila} aria-label={t("Estilos de página", "Website styles")}>
          {demos.map((d, i) => (
            <TarjetaEstilo
              key={d.id}
              demo={d}
              alProbar={alProbar}
              activa={!carrusel.conScroll || carrusel.activa === i}
              mostrar={cerca && (!carrusel.conScroll || Math.abs(activaDiferida - i) <= 2)}
              retraso={(i % 4) * 0.08}
            />
          ))}
        </ul>

        {carrusel.conScroll && (
          <>
            <button
              type="button"
              className={`${estilos.flecha} ${estilos.izquierda}`}
              onClick={() => carrusel.irA(carrusel.activa - 1)}
              disabled={carrusel.activa === 0}
              aria-label={t("Estilo anterior", "Previous style")}
            >
              <Flecha />
            </button>
            <button
              type="button"
              className={`${estilos.flecha} ${estilos.derecha}`}
              onClick={() => carrusel.irA(carrusel.activa + 1)}
              disabled={carrusel.activa === ultima}
              aria-label={t("Estilo siguiente", "Next style")}
            >
              <Flecha />
            </button>
          </>
        )}
      </div>

      {carrusel.conScroll && (
        <div className={estilos.puntos} aria-hidden="true">
          {demos.map((d, i) => (
            <span key={d.id} className={i === carrusel.activa ? estilos.puntoActivo : estilos.punto} />
          ))}
        </div>
      )}
    </section>
  );
}

function TarjetaEstilo({ demo, alProbar, activa, mostrar, retraso }) {
  const t = useT();
  return (
    <li className={estilos.tarjeta} data-activa={activa}>
      <Revelar retraso={retraso}>
        <div className={estilos.vista}>
          {/* La vista previa no recibe toques: el botón de encima abre el demo completo */}
          <VistaPrevia demo={demo} mostrar={mostrar} etiqueta={`${t("Vista previa", "Preview")}: ${t(demo.tipo)}`} />
          {/* Todo el teléfono es el botón. El velo y el círculo dicen "tócame" sin un botón aparte */}
          <button type="button" className={estilos.abrir} onClick={() => alProbar(demo)}>
            <span className={estilos.velo} aria-hidden="true" />
            <span className={estilos.disco}>
              <IconoToque />
              <span className={estilos.discoTexto}>{t("Probar", "Try it")}</span>
              <span className={estilos.oculto}>: {t(demo.tipo)}</span>
            </span>
          </button>
        </div>
        <h3>{t(demo.tipo)}</h3>
        <p>{t(demo.resumen)}</p>
        <BotonWhatsApp chico variante="borde" mensaje={mensajes.demo(demo, t)}>
          {t("Quiero una así", "I want one like this")}
        </BotonWhatsApp>
      </Revelar>
    </li>
  );
}

// Cada vista previa es un demo completo. Se dibuja recién cuando le toca verse y,
// una vez dibujada, no se vuelve a dibujar al deslizar: así el celular no se traba.
const VistaPrevia = memo(function VistaPrevia({ demo, etiqueta, mostrar }) {
  const [dibujada, setDibujada] = useState(mostrar);
  if (mostrar && !dibujada) setDibujada(true);
  const Demo = demo.Componente;

  return (
    <div className={estilos.mini} inert>
      <div className={estilos.escala}>
        <Telefono etiqueta={etiqueta}>
          {dibujada && (
            <ContextoVistaPrevia.Provider value={true}>
              <Demo />
            </ContextoVistaPrevia.Provider>
          )}
        </Telefono>
      </div>
    </div>
  );
});

function IconoToque() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path
        d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.6 15.6a1.5 1.5 0 0 1 2.3-1.9L9 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Flecha() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
