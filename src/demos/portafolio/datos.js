// Textos con { es, en }: el demo muestra el del idioma activo.
export const autora = {
  nombre: "Valeria Gómez",
  oficio: { es: "Diseño gráfico en León", en: "Graphic design in León" },
};

export const filtros = [
  { id: "todo", nombre: { es: "Todo", en: "All" } },
  { id: "logos", nombre: { es: "Logos", en: "Logos" } },
  { id: "afiches", nombre: { es: "Afiches", en: "Posters" } },
  { id: "empaques", nombre: { es: "Empaques", en: "Packaging" } },
];

// `estilo` elige el dibujo CSS de cada pieza (ver DemoPortafolio.module.css).
export const trabajos = [
  {
    id: "volcan",
    titulo: "Café Volcán",
    tipo: "logos",
    estilo: "uno",
    anio: 2026,
    descripcion: {
      es: "Logo para una cafetería de Estelí: el volcán y la taza en una sola forma.",
      en: "Logo for a café in Estelí: the volcano and the cup in a single shape.",
    },
  },
  {
    id: "festival",
    titulo: "Festival del Lago",
    tipo: "afiches",
    estilo: "dos",
    anio: 2026,
    descripcion: {
      es: "Afiche para un festival de música con franjas que imitan el oleaje.",
      en: "Poster for a music festival with stripes that echo the waves.",
    },
  },
  {
    id: "sol",
    titulo: "Panadería Sol",
    tipo: "logos",
    estilo: "tres",
    anio: 2025,
    descripcion: {
      es: "Identidad cálida para una panadería de barrio: un sol que también es pan.",
      en: "A warm identity for a neighborhood bakery: a sun that is also a loaf.",
    },
  },
  {
    id: "jazz",
    titulo: "Noche de jazz",
    tipo: "afiches",
    estilo: "cuatro",
    anio: 2025,
    descripcion: {
      es: "Serie de afiches para noches de jazz, con formas que siguen el ritmo.",
      en: "A poster series for jazz nights, with shapes that follow the rhythm.",
    },
  },
  {
    id: "cacao",
    titulo: "Cacao Ometepe",
    tipo: "empaques",
    estilo: "cinco",
    anio: 2026,
    descripcion: {
      es: "Empaque para tabletas de chocolate, con las dos montañas de la isla.",
      en: "Packaging for chocolate bars, featuring the island's two peaks.",
    },
  },
  {
    id: "miel",
    titulo: "Miel del Norte",
    tipo: "empaques",
    estilo: "seis",
    anio: 2024,
    descripcion: {
      es: "Etiquetas para frascos de miel con un panal hecho de círculos.",
      en: "Labels for honey jars with a honeycomb made of circles.",
    },
  },
];

export const tiposProyecto = [
  { id: "logo", nombre: { es: "Logo", en: "Logo" } },
  { id: "afiche", nombre: { es: "Afiche", en: "Poster" } },
  { id: "empaque", nombre: { es: "Empaque", en: "Packaging" } },
  { id: "otro", nombre: { es: "Otro", en: "Other" } },
];

export const presupuestos = [
  { id: "chico", nombre: { es: "Hasta C$ 3,000", en: "Up to C$ 3,000" } },
  { id: "medio", nombre: { es: "C$ 3,000 a 8,000", en: "C$ 3,000 to 8,000" } },
  { id: "grande", nombre: { es: "Más de C$ 8,000", en: "Over C$ 8,000" } },
  { id: "nose", nombre: { es: "Aún no sé", en: "Not sure yet" } },
];
