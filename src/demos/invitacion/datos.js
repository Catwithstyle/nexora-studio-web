// Textos con { es, en }: el demo muestra el del idioma activo.
export const boda = {
  novios: ["Ana", "Luis"],
  fecha: new Date(2027, 10, 13, 16, 0),
  fechaTexto: { es: "Sábado 13 de noviembre de 2027", en: "Saturday, November 13, 2027" },
  lugar: "Granada, Nicaragua",
  fechaLimite: { es: "1 de octubre de 2027", en: "October 1, 2027" },
  foto: "boda-3",
};

export const itinerario = [
  { hora: { es: "4:00 p. m.", en: "4:00 p.m." }, titulo: { es: "Ceremonia", en: "Ceremony" }, lugar: "Iglesia La Merced" },
  { hora: { es: "6:00 p. m.", en: "6:00 p.m." }, titulo: { es: "Recepción", en: "Reception" }, lugar: "Jardín Los Malinches" },
];

export const vestimenta = { es: "Formal, en colores claros", en: "Formal, in light colors" };

// Escenas del clip "save the date". Cada una dura lo mismo; con 5 escenas el clip dura 20 s.
export const escenas = [
  {
    foto: "boda-1",
    alt: { es: "Ana y Luis abrazados entre flores silvestres", en: "Ana and Luis hugging among wildflowers" },
    lineas: { es: ["Save", "the date"], en: ["Save", "the date"] },
    estilo: "titular",
  },
  {
    foto: "boda-3",
    alt: { es: "Ana y Luis juntos en el campo al atardecer", en: "Ana and Luis together in a field at sunset" },
    lineas: { es: ["Ana", "y Luis"], en: ["Ana", "& Luis"] },
    estilo: "nombres",
  },
  {
    foto: "boda-4",
    alt: { es: "Luis abraza a Ana en el campo", en: "Luis holds Ana in the field" },
    lineas: { es: ["13", "noviembre", "2027"], en: ["13", "November", "2027"] },
    estilo: "fecha",
  },
  {
    foto: "boda-lugar",
    alt: { es: "Calle de casas de colores en Granada", en: "A street of colorful houses in Granada" },
    lineas: { es: ["Granada", "Nicaragua"], en: ["Granada", "Nicaragua"] },
    estilo: "lugar",
  },
  {
    foto: "boda-2",
    alt: { es: "Luis sostiene a Ana entre las flores", en: "Luis lifts Ana among the flowers" },
    lineas: { es: ["Guarda", "la fecha"], en: ["Mark", "your calendar"] },
    estilo: "titular",
    pie: { es: "Invitación formal muy pronto", en: "Formal invitation to follow" },
  },
];
