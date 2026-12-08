// Fechas de la agenda del demo: los próximos días hábiles a partir de mañana.
// Los domingos aparecen cerrados y algunas horas salen ocupadas para que se vea real.

function claveDe(fecha) {
  return `${fecha.getFullYear()}-${fecha.getMonth() + 1}-${fecha.getDate()}`;
}

export function proximosDias(cantidad, desde) {
  const dias = [];
  for (let i = 1; dias.length < cantidad; i++) {
    const fecha = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate() + i);
    dias.push({ fecha, clave: claveDe(fecha), cerrado: fecha.getDay() === 0 });
  }
  return dias;
}

export function estaOcupada(indiceDia, indiceHora) {
  return (indiceDia * 3 + indiceHora) % 5 === 0;
}

const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export function fechaLarga(fecha, locale = "es-NI") {
  return mayuscula(fecha.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" }));
}

export function diaCorto(fecha, locale = "es-NI") {
  return mayuscula(fecha.toLocaleDateString(locale, { weekday: "short" }).replace(".", ""));
}
