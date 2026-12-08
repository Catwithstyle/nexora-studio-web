import { useCallback, useEffect, useMemo, useState } from "react";
import { ContextoPreferencias, crearTraductor } from "./contexto.js";

// El script de index.html ya eligió tema e idioma antes de pintar; aquí se leen de <html>.
function leerInicial() {
  const raiz = document.documentElement;
  return {
    tema: raiz.dataset.tema === "claro" ? "claro" : "oscuro",
    idioma: raiz.lang === "en" ? "en" : "es",
  };
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, valor);
  } catch {
    // Sin almacenamiento (modo privado estricto): la preferencia dura solo esta visita.
  }
}

export function Preferencias({ children }) {
  const [inicial] = useState(leerInicial);
  const [tema, setTema] = useState(inicial.tema);
  const [idioma, setIdioma] = useState(inicial.idioma);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.dataset.tema = tema;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", tema === "claro" ? "#f3efe6" : "#0b1d22");
  }, [tema]);

  // Título y descripción siguen al idioma elegido (lo que leen los buscadores y la pestaña).
  useEffect(() => {
    const en = idioma === "en";
    document.documentElement.lang = idioma;
    document.title = en
      ? "Nexora Studio | Websites for businesses in Nicaragua"
      : "Nexora Studio | Páginas web para negocios en Nicaragua";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        en
          ? "Websites for businesses in Nicaragua: cafés, shops, QR menus, bookings, invitations and more. Try the demos and get a quote on WhatsApp."
          : "Páginas web para negocios en Nicaragua: cafeterías, tiendas, menús con QR, citas, invitaciones y más. Prueba los demos y cotiza por WhatsApp.",
      );
  }, [idioma]);

  const cambiarTema = useCallback(() => {
    const raiz = document.documentElement;
    raiz.dataset.cambiandoTema = "";
    setTimeout(() => delete raiz.dataset.cambiandoTema, 450);
    setTema((actual) => {
      const nuevo = actual === "claro" ? "oscuro" : "claro";
      guardar("nexora-tema", nuevo);
      return nuevo;
    });
  }, []);

  const cambiarIdioma = useCallback(() => {
    setIdioma((actual) => {
      const nuevo = actual === "en" ? "es" : "en";
      guardar("nexora-idioma", nuevo);
      return nuevo;
    });
  }, []);

  const valor = useMemo(
    () => ({
      tema,
      idioma,
      cambiarTema,
      cambiarIdioma,
      t: crearTraductor(idioma),
      locale: idioma === "en" ? "en-US" : "es-NI",
    }),
    [tema, idioma, cambiarTema, cambiarIdioma],
  );

  return <ContextoPreferencias.Provider value={valor}>{children}</ContextoPreferencias.Provider>;
}
