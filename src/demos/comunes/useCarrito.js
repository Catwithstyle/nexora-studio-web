import { useReducer } from "react";

// Carrito compartido por los demos de venta.
// Cada línea: { clave, nombre, detalle, precio, cantidad, foto }.
// La clave junta nombre y variantes, así "Latte grande" y "Latte regular" son líneas distintas.
function reducir(lineas, accion) {
  switch (accion.tipo) {
    case "agregar": {
      const { linea } = accion;
      if (lineas.some((l) => l.clave === linea.clave)) {
        return lineas.map((l) => (l.clave === linea.clave ? { ...l, cantidad: l.cantidad + linea.cantidad } : l));
      }
      return [...lineas, linea];
    }
    case "cantidad":
      return lineas
        .map((l) => (l.clave === accion.clave ? { ...l, cantidad: accion.cantidad } : l))
        .filter((l) => l.cantidad > 0);
    case "vaciar":
      return [];
    default:
      return lineas;
  }
}

export function useCarrito() {
  const [lineas, despachar] = useReducer(reducir, []);
  return {
    lineas,
    cantidad: lineas.reduce((s, l) => s + l.cantidad, 0),
    subtotal: lineas.reduce((s, l) => s + l.cantidad * l.precio, 0),
    agregar: (linea) => despachar({ tipo: "agregar", linea }),
    cambiarCantidad: (clave, cantidad) => despachar({ tipo: "cantidad", clave, cantidad }),
    vaciar: () => despachar({ tipo: "vaciar" }),
  };
}
