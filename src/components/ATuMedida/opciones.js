// Opciones del probador "A tu medida". Cada color trae el tono del texto que va encima
// (`sobre`) y un tono para usarlo como texto sobre el fondo claro (`texto`), así siempre se lee.
export const colores = [
  { id: "coral", nombre: { es: "Coral", en: "Coral" }, fondo: "#c4451f", sobre: "#ffffff", texto: "#a83a18" },
  { id: "bosque", nombre: { es: "Bosque", en: "Forest" }, fondo: "#2f6b4f", sobre: "#ffffff", texto: "#2f6b4f" },
  { id: "oceano", nombre: { es: "Océano", en: "Ocean" }, fondo: "#1f5f8b", sobre: "#ffffff", texto: "#1f5f8b" },
  { id: "uva", nombre: { es: "Uva", en: "Grape" }, fondo: "#6a3d9a", sobre: "#ffffff", texto: "#6a3d9a" },
  { id: "carbon", nombre: { es: "Carbón", en: "Charcoal" }, fondo: "#22252a", sobre: "#ffffff", texto: "#22252a" },
  { id: "mostaza", nombre: { es: "Mostaza", en: "Mustard" }, fondo: "#e0a526", sobre: "#1d1a12", texto: "#7a5300" },
];

export const letras = [
  { id: "moderna", nombre: { es: "Moderna", en: "Modern" }, familia: '"Bricolage Grotesque Variable", sans-serif' },
  { id: "clasica", nombre: { es: "Clásica", en: "Classic" }, familia: '"Fraunces Variable", serif' },
  { id: "fuerte", nombre: { es: "Fuerte", en: "Bold" }, familia: '"Unbounded Variable", sans-serif' },
  { id: "sencilla", nombre: { es: "Sencilla", en: "Simple" }, familia: '"Figtree Variable", sans-serif' },
];

export const formas = [
  { id: "redonda", nombre: { es: "Redonda", en: "Rounded" }, radio: "999px", radioFoto: "22px" },
  { id: "suave", nombre: { es: "Suave", en: "Soft" }, radio: "10px", radioFoto: "12px" },
  { id: "recta", nombre: { es: "Recta", en: "Square" }, radio: "0px", radioFoto: "0px" },
];

export const negocios = [
  {
    id: "cafe",
    nombre: { es: "Café", en: "Café" },
    foto: "cafe-local",
    lema: { es: "Café de la casa y pan del día", en: "House coffee and fresh bread" },
    accion: { es: "Pedir ahora", en: "Order now" },
    lista: [
      { es: "Menú", en: "Menu" },
      { es: "Pedidos", en: "Orders" },
      { es: "Ubicación", en: "Location" },
    ],
  },
  {
    id: "ropa",
    nombre: { es: "Tienda", en: "Shop" },
    foto: "ropa-portada",
    lema: { es: "Ropa nueva cada semana", en: "New arrivals every week" },
    accion: { es: "Ver catálogo", en: "See catalog" },
    lista: [
      { es: "Catálogo", en: "Catalog" },
      { es: "Tallas", en: "Sizes" },
      { es: "Envíos", en: "Shipping" },
    ],
  },
  {
    id: "evento",
    nombre: { es: "Evento", en: "Event" },
    foto: "boda-lugar",
    lema: { es: "Te esperamos para celebrar", en: "Come celebrate with us" },
    accion: { es: "Confirmar asistencia", en: "RSVP" },
    lista: [
      { es: "Fecha", en: "Date" },
      { es: "Lugar", en: "Venue" },
      { es: "Fotos", en: "Photos" },
    ],
  },
];

export const extras = [
  { es: "Tu logo y tus colores", en: "Your logo and colors" },
  { es: "Fotos de tu negocio", en: "Photos of your business" },
  { es: "Tus textos y precios", en: "Your copy and prices" },
  { es: "Las secciones que necesites", en: "The sections you need" },
  { es: "Pedidos, citas o reservas", en: "Orders, bookings or RSVPs" },
  { es: "En español, inglés o ambos", en: "In Spanish, English or both" },
];
