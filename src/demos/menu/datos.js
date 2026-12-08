// Textos con { es, en }: el demo muestra el del idioma activo.
export const negocio = {
  nombre: "La Esquina",
  lema: { es: "Comida nica de siempre", en: "Classic Nicaraguan food" },
  mesa: 4,
  portada: "menu-portada",
};

export const secciones = [
  { id: "platos", nombre: { es: "Platos", en: "Mains" } },
  { id: "bebidas", nombre: { es: "Bebidas", en: "Drinks" } },
  { id: "postres", nombre: { es: "Postres", en: "Desserts" } },
];

export const etiquetas = {
  vegetariano: { es: "Vegetariano", en: "Vegetarian" },
  casa: { es: "De la casa", en: "House special" },
  natural: { es: "Natural", en: "Fresh" },
};

export const platos = [
  {
    id: "gallo-pinto",
    seccion: "platos",
    nombre: { es: "Gallo pinto con maduro", en: "Gallo pinto with plantain" },
    descripcion: { es: "Arroz y frijoles, maduro frito, aguacate y pico de gallo.", en: "Rice and beans, fried sweet plantain, avocado and pico de gallo." },
    precio: 120,
    foto: "menu-gallo-pinto",
    etiqueta: "vegetariano",
  },
  {
    id: "carne-asada",
    seccion: "platos",
    nombre: { es: "Carne asada", en: "Grilled steak" },
    descripcion: { es: "A la parrilla, con arroz, ensalada y rábano.", en: "Grilled, with rice, salad and radish." },
    precio: 220,
    foto: "menu-carne-asada",
    etiqueta: "casa",
  },
  {
    id: "frito",
    seccion: "platos",
    nombre: { es: "Frito de la casa", en: "House fry plate" },
    descripcion: { es: "Pescado frito, tostones y cebolla encurtida.", en: "Fried fish, tostones and pickled onion." },
    precio: 180,
    foto: "menu-pescado",
  },
  {
    id: "limonada",
    seccion: "bebidas",
    nombre: { es: "Limonada con hierbabuena", en: "Mint lemonade" },
    descripcion: { es: "Hecha al momento, con poca azúcar.", en: "Made to order, lightly sweetened." },
    precio: 45,
    foto: "menu-limonada",
    etiqueta: "natural",
  },
  {
    id: "maracuya",
    seccion: "bebidas",
    nombre: { es: "Fresco de maracuyá", en: "Passion fruit juice" },
    descripcion: { es: "Maracuyá con hielo y semillas.", en: "Passion fruit over ice, seeds and all." },
    precio: 50,
    foto: "menu-fresco",
    etiqueta: "natural",
  },
  {
    id: "flan",
    seccion: "postres",
    nombre: { es: "Flan de caramelo", en: "Caramel flan" },
    descripcion: { es: "Receta de la abuela, porción generosa.", en: "Grandma's recipe, generous slice." },
    precio: 70,
    foto: "menu-flan",
  },
];
