import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { foto } from "../../lib/fotos.js";
import { mensajes } from "../../lib/whatsapp.js";
import { useT } from "../../preferencias/contexto.js";
import { BotonWhatsApp } from "../Boton/BotonWhatsApp.jsx";
import { Revelar } from "../Revelar/Revelar.jsx";
import { colores, extras, formas, letras, negocios } from "./opciones.js";
import estilos from "./ATuMedida.module.css";

export function ATuMedida() {
  const idNombre = useId();
  const t = useT();
  const reducir = useReducedMotion();
  const [nombre, setNombre] = useState("");
  const [color, setColor] = useState(colores[0]);
  const [letra, setLetra] = useState(letras[0]);
  const [forma, setForma] = useState(formas[0]);
  const [negocio, setNegocio] = useState(negocios[0]);
  // Cuenta cada cambio para que la muestra dé un destello y se note qué se movió
  const [cambios, setCambios] = useState(0);
  const conDestello = (fijar) => (valor) => {
    fijar(valor);
    setCambios((n) => n + 1);
  };

  const nombreVisible = nombre.trim() || t("Tu negocio", "Your business");
  const mensaje = mensajes.personalizada(
    { nombre: nombreVisible, color: t(color.nombre).toLowerCase(), letra: t(letra.nombre).toLowerCase() },
    t,
  );

  const variables = {
    "--p-color": color.fondo,
    "--p-sobre": color.sobre,
    "--p-texto": color.texto,
    "--p-letra": letra.familia,
    "--p-radio": forma.radio,
    "--p-radio-foto": forma.radioFoto,
  };

  return (
    <section className={estilos.seccion} id="a-tu-medida" aria-labelledby="titulo-medida">
      <Revelar className={estilos.cabeza}>
        <h2 id="titulo-medida">
          {t("Lo que viste es", "What you just saw is")} <span className={estilos.resalte}>{t("solo el comienzo.", "only the start.")}</span>
        </h2>
        <p>
          {t(
            "Cada página se arma con tu marca: colores, letra, fotos y las funciones que tu negocio necesita. Juega con esta muestra.",
            "Every site is built around your brand: colors, fonts, photos and the features your business needs. Play with this sample.",
          )}
        </p>
      </Revelar>

      <div className={estilos.probador}>
        {/* En celular la muestra queda fija arriba mientras se eligen las opciones debajo */}
        <Revelar className={estilos.ladoMuestra}>
          <p className={estilos.etiquetaMuestra} aria-hidden="true">
            {t("Tu página, en vivo", "Your site, live")}
          </p>
          <div className={estilos.muestra} style={variables}>
            {cambios > 0 && !reducir && <span key={cambios} className={estilos.destello} aria-hidden="true" />}
            <div className={estilos.muestraFoto}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={negocio.id}
                  src={foto(negocio.foto)}
                  alt=""
                  width="450"
                  height="300"
                  initial={reducir ? false : { opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>
            </div>
            <p className={estilos.muestraNombre}>{nombreVisible}</p>
            <p className={estilos.muestraLema}>{t(negocio.lema)}</p>
            <ul className={estilos.muestraLista}>
              {negocio.lista.map((item) => (
                <li key={item.es}>{t(item)}</li>
              ))}
            </ul>
            <span className={estilos.muestraBoton}>{t(negocio.accion)}</span>
          </div>
        </Revelar>

        <Revelar className={estilos.controles} retraso={0.1}>
          <label className={estilos.campo} htmlFor={idNombre}>
            <span>{t("Nombre de tu negocio", "Your business name")}</span>
            <input
              id={idNombre}
              type="text"
              value={nombre}
              maxLength={28}
              placeholder={t("Escríbelo aquí", "Type it here")}
              onChange={(e) => setNombre(e.target.value)}
            />
          </label>

          <Grupo etiqueta={t("Tipo de negocio", "Business type")} opciones={negocios} valor={negocio} alCambiar={conDestello(setNegocio)} />
          <Grupo
            etiqueta={t("Color", "Color")}
            opciones={colores}
            valor={color}
            alCambiar={conDestello(setColor)}
            muestra={(c) => <span className={estilos.gota} style={{ background: c.fondo }} aria-hidden="true" />}
          />
          <Grupo
            etiqueta={t("Letra", "Font")}
            opciones={letras}
            valor={letra}
            alCambiar={conDestello(setLetra)}
            muestra={(l) => (
              <span className={estilos.aa} style={{ fontFamily: l.familia }} aria-hidden="true">
                Aa
              </span>
            )}
          />
          <Grupo etiqueta={t("Forma", "Shape")} opciones={formas} valor={forma} alCambiar={conDestello(setForma)} />

          <BotonWhatsApp mensaje={mensaje} className={estilos.pedir}>
            {t("Quiero mi página así", "I want my site like this")}
          </BotonWhatsApp>
        </Revelar>
      </div>

      <Revelar className={estilos.extras}>
        <p className={estilos.extrasTitulo}>{t("Y además, todo se adapta a ti:", "And everything adapts to you:")}</p>
        <ul>
          {extras.map((e) => (
            <li key={e.es}>{t(e)}</li>
          ))}
        </ul>
      </Revelar>
    </section>
  );
}

function Grupo({ etiqueta, opciones, valor, alCambiar, muestra }) {
  const t = useT();
  const nombre = useId();
  return (
    <fieldset className={estilos.grupo}>
      <legend>{etiqueta}</legend>
      <div className={estilos.opciones}>
        {opciones.map((o) => (
          <label key={o.id} className={estilos.opcion} htmlFor={`${nombre}-${o.id}`}>
            <input type="radio" id={`${nombre}-${o.id}`} name={nombre} checked={valor.id === o.id} onChange={() => alCambiar(o)} />
            {muestra?.(o)}
            <span>{t(o.nombre)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
