import estilos from "./Boton.module.css";

// Con `href` se dibuja un enlace; sin `href`, un botón.
// `externo` abre el enlace en otra pestaña de forma segura.
export function Boton({ href, externo = false, variante = "sol", chico = false, className = "", children, ...resto }) {
  const clases = [estilos.boton, estilos[variante], chico && estilos.chico, className].filter(Boolean).join(" ");

  if (href) {
    const extra = externo ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a className={clases} href={href} {...extra} {...resto}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={clases} {...resto}>
      {children}
    </button>
  );
}
