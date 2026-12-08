// Textos con { es, en }: el demo muestra el del idioma activo.
export const negocio = {
  nombre: ["Barbería", "Los Robles"],
  descripcion: { es: "Cortes y barba en Managua", en: "Haircuts and beards in Managua" },
  portada: "barberia-local",
};

export const servicios = [
  {
    id: "corte",
    nombre: { es: "Corte", en: "Haircut" },
    detalle: { es: "Tijera o máquina, con lavado", en: "Scissors or clippers, with wash" },
    minutos: 40,
    precio: 200,
    foto: "barberia-corte",
  },
  {
    id: "barba",
    nombre: { es: "Barba", en: "Beard" },
    detalle: { es: "Perfilado y toalla caliente", en: "Shape-up and hot towel" },
    minutos: 30,
    precio: 150,
    foto: "barberia-barba",
  },
  {
    id: "completo",
    nombre: { es: "Corte y barba", en: "Cut and beard" },
    detalle: { es: "El servicio completo", en: "The full service" },
    minutos: 60,
    precio: 300,
    foto: "barberia-navaja",
  },
];

export const barberos = [
  { id: "cualquiera", nombre: { es: "Cualquiera", en: "Anyone" } },
  { id: "marvin", nombre: "Marvin" },
  { id: "jose", nombre: "José" },
];

export const galeria = [
  { foto: "barberia-corte", alt: { es: "Barbero cortando el cabello con tijeras", en: "Barber cutting hair with scissors" } },
  { foto: "barberia-navaja", alt: { es: "Barbero marcando el corte con navaja", en: "Barber detailing a cut with a razor" } },
  { foto: "barberia-barba", alt: { es: "Barbero recortando una barba", en: "Barber trimming a beard" } },
  { foto: "barberia-herramientas", alt: { es: "Tijeras, peine y máquinas sobre la mesa", en: "Scissors, comb and clippers on the table" } },
];

export const horario = [
  { dias: { es: "Lunes a viernes", en: "Monday to Friday" }, horas: "9:00 – 19:00" },
  { dias: { es: "Sábado", en: "Saturday" }, horas: "8:00 – 17:00" },
  { dias: { es: "Domingo", en: "Sunday" }, horas: { es: "Cerrado", en: "Closed" } },
];

export const horas = ["9:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

// Algunas horas salen ocupadas para que la agenda se vea real.
export function estaOcupada(indiceDia, indiceHora) {
  return (indiceDia * 2 + indiceHora * 3) % 7 === 1;
}
