// Textos con { es, en }: el demo muestra el del idioma activo.
export const negocio = {
  nombre: "Café Mombacho",
  lema: { es: "Café de altura y pan recién horneado", en: "Highland coffee and fresh-baked bread" },
  horario: { es: "Abierto hoy de 7:00 a 20:00", en: "Open today 7 a.m. to 8 p.m." },
  portada: "cafe-local",
};

export const categorias = [
  { id: "calientes", nombre: { es: "Calientes", en: "Hot" } },
  { id: "frios", nombre: { es: "Fríos", en: "Iced" } },
  { id: "pan", nombre: { es: "Pan y postres", en: "Bakery" } },
];

// `personalizable` muestra tamaño y tipo de leche al pedir.
export const productos = [
  {
    id: "latte",
    nombre: { es: "Latte", en: "Latte" },
    descripcion: { es: "Espresso doble con leche cremosa.", en: "Double espresso with creamy milk." },
    precio: 75,
    categoria: "calientes",
    foto: "cafe-latte",
    personalizable: true,
  },
  {
    id: "capuchino",
    nombre: { es: "Capuchino", en: "Cappuccino" },
    descripcion: { es: "Espresso con espuma de leche y arte latte.", en: "Espresso with milk foam and latte art." },
    precio: 70,
    categoria: "calientes",
    foto: "cafe-capuchino",
    personalizable: true,
  },
  {
    id: "helado",
    nombre: { es: "Café helado", en: "Iced coffee" },
    descripcion: { es: "Café de Matagalpa con leche y hielo.", en: "Matagalpa coffee with milk and ice." },
    precio: 85,
    categoria: "frios",
    foto: "cafe-helado",
    personalizable: true,
  },
  {
    id: "croissant",
    nombre: { es: "Croissant", en: "Croissant" },
    descripcion: { es: "De mantequilla, horneado cada mañana.", en: "Butter croissant, baked every morning." },
    precio: 55,
    categoria: "pan",
    foto: "cafe-croissant",
  },
  {
    id: "cheesecake",
    nombre: { es: "Cheesecake", en: "Cheesecake" },
    descripcion: { es: "Porción con salsa de arándanos.", en: "A slice with blueberry sauce." },
    precio: 95,
    categoria: "pan",
    foto: "cafe-cheesecake",
  },
  {
    id: "pan",
    nombre: { es: "Pan dulce", en: "Sweet bread" },
    descripcion: { es: "Cuatro piezas surtidas del día.", en: "Four assorted pieces of the day." },
    precio: 60,
    categoria: "pan",
    foto: "cafe-pasteles",
  },
];

export const tamanos = [
  { id: "regular", nombre: { es: "Regular", en: "Regular" }, extra: 0 },
  { id: "grande", nombre: { es: "Grande", en: "Large" }, extra: 20 },
];

export const leches = [
  { id: "entera", nombre: { es: "Entera", en: "Whole" }, extra: 0 },
  { id: "sin-lactosa", nombre: { es: "Sin lactosa", en: "Lactose-free" }, extra: 0 },
  { id: "avena", nombre: { es: "Avena", en: "Oat" }, extra: 15 },
];

export const entregas = [
  { id: "recoger", nombre: { es: "Recoger", en: "Pick up" }, detalle: { es: "Listo en 15 min", en: "Ready in 15 min" }, costo: 0 },
  { id: "domicilio", nombre: { es: "A domicilio", en: "Delivery" }, detalle: { es: "C$ 40 · 30 a 45 min", en: "C$ 40 · 30 to 45 min" }, costo: 40 },
];
