import { useState } from "react";
import { codigo, cordobas } from "../../lib/formato.js";
import { useT } from "../../preferencias/contexto.js";
import comunes from "../comunes/comunes.module.css";
import { EtiquetaDemo } from "../comunes/EtiquetaDemo.jsx";
import { Exito } from "../comunes/Exito.jsx";
import { Hoja } from "../comunes/Hoja.jsx";
import { Nota } from "../comunes/Nota.jsx";
import ui from "../comunes/ui.module.css";
import { galeria, horario, negocio, servicios } from "./datos.js";
import { HojaReserva } from "./HojaReserva.jsx";
import { Foto } from "../comunes/Foto.jsx";
import estilos from "./DemoPresentacion.module.css";

export function DemoPresentacion() {
  const t = useT();
  const [reservando, setReservando] = useState(null);
  const [turno, setTurno] = useState(null);
  const [mapa, setMapa] = useState(false);
  const [linea1, linea2] = negocio.nombre;

  function reservar(datos) {
    setReservando(null);
    setTurno({ ...datos, codigo: codigo("LR-") });
  }

  if (turno) {
    return (
      <div className={estilos.raiz}>
        <Exito titulo={t("¡Turno reservado!", "You're booked!")}>
          <dl className={estilos.ticket}>
            <div>
              <dt>{t("Servicio", "Service")}</dt>
              <dd>{t(turno.servicio.nombre)}</dd>
            </div>
            <div>
              <dt>{t("Cuándo", "When")}</dt>
              <dd>
                {turno.dia}, {turno.hora}
              </dd>
            </div>
            <div>
              <dt>{t("Barbero", "Barber")}</dt>
              <dd>{t(turno.barbero.nombre)}</dd>
            </div>
            <div>
              <dt>{t("Precio", "Price")}</dt>
              <dd>{cordobas(turno.servicio.precio)}</dd>
            </div>
            <div>
              <dt>{t("Código", "Code")}</dt>
              <dd>{turno.codigo}</dd>
            </div>
          </dl>
          <Nota>
            {t(
              `En tu página real, el turno de ${turno.nombre} te llega por WhatsApp y le recordamos una hora antes.`,
              `On your real site, ${turno.nombre}'s booking reaches your WhatsApp and they get a reminder an hour before.`,
            )}
          </Nota>
          <button type="button" className={ui.principal} onClick={() => setTurno(null)}>
            {t("Listo", "Done")}
          </button>
        </Exito>
      </div>
    );
  }

  const hojaAbierta = !!reservando;

  return (
    <div className={estilos.raiz}>
      <div className={comunes.desplazable} inert={hojaAbierta}>
        <div className={estilos.portada}>
          <Foto nombre={negocio.portada} tam="300px" alt="" width="600" height="700" />
          <EtiquetaDemo className={estilos.etiqueta} />
          <p className={estilos.nombre}>
            {linea1}
            <br />
            {linea2}
          </p>
          <p>{t(negocio.descripcion)}</p>
        </div>

        <section className={estilos.seccion} aria-label={t("Servicios", "Services")}>
          <p className={estilos.seccionTitulo}>{t("Servicios", "Services")}</p>
          <ul className={estilos.servicios}>
            {servicios.map((s) => (
              <li key={s.id}>
                <button type="button" className={estilos.servicio} onClick={() => setReservando(s.id)}>
                  <Foto nombre={s.foto} tam="60px" alt="" width="120" height="120" perezosa />
                  <span className={estilos.servicioTexto}>
                    <strong>{t(s.nombre)}</strong>
                    <span>
                      {t(s.detalle)} · {s.minutos} min
                    </span>
                  </span>
                  <span className={estilos.servicioPrecio}>{cordobas(s.precio)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className={estilos.seccion} aria-label={t("Nuestro trabajo", "Our work")}>
          <p className={estilos.seccionTitulo}>{t("Nuestro trabajo", "Our work")}</p>
          <ul className={estilos.galeria}>
            {galeria.map((g) => (
              <li key={g.foto}>
                <Foto nombre={g.foto} tam="140px" alt={t(g.alt)} width="300" height="300" perezosa />
              </li>
            ))}
          </ul>
        </section>

        <section className={estilos.seccion} aria-label={t("Horario", "Opening hours")}>
          <p className={estilos.seccionTitulo}>{t("Horario", "Opening hours")}</p>
          <dl className={estilos.horario}>
            {horario.map((h) => (
              <div key={h.dias.es}>
                <dt>{t(h.dias)}</dt>
                <dd>{t(h.horas)}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className={`${ui.secundario} ${estilos.mapa}`} aria-pressed={mapa} onClick={() => setMapa((v) => !v)}>
            {t("Cómo llegar", "Directions")}
          </button>
          {mapa && (
            <Nota>
              {t("En tu página, este botón abre Google Maps con tu dirección.", "On your site, this button opens Google Maps with your address.")}
            </Nota>
          )}
        </section>
      </div>

      <div className={ui.barraPie} inert={hojaAbierta}>
        <button type="button" className={ui.principal} onClick={() => setReservando(servicios[0].id)}>
          {t("Reservar turno", "Book appointment")}
        </button>
      </div>

      <Hoja abierta={hojaAbierta} alCerrar={() => setReservando(null)} titulo={t("Reservar turno", "Book appointment")}>
        {reservando && <HojaReserva key={reservando} servicioInicial={reservando} alReservar={reservar} />}
      </Hoja>
    </div>
  );
}
