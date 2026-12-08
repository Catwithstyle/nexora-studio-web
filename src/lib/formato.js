export function cordobas(monto) {
  return `C$ ${monto.toLocaleString("es-NI")}`;
}

// Número corto de pedido o cita, para que la pantalla de éxito se vea real.
export function codigo(prefijo = "") {
  return `${prefijo}${Math.floor(1000 + Math.random() * 9000)}`;
}
