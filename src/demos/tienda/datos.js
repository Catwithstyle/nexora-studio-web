// Textos con { es, en }: el demo muestra el del idioma activo.
export const tienda = {
  nombre: "Marea",
  ciudad: { es: "Boutique en Managua", en: "Boutique in Managua" },
  portada: "ropa-portada",
};

export const filtros = [
  { id: "todo", nombre: { es: "Todo", en: "All" } },
  { id: "vestidos", nombre: { es: "Vestidos", en: "Dresses" } },
  { id: "camisas", nombre: { es: "Camisas", en: "Shirts" } },
];

// En `tallas`, false marca una talla agotada.
export const productos = [
  { id: "brisa", nombre: { es: "Vestido Brisa", en: "Brisa dress" }, categoria: "vestidos", precio: 1150, foto: "ropa-vestido-verde", tallas: { S: true, M: true, L: false, XL: true } },
  { id: "girasol", nombre: { es: "Vestido Girasol", en: "Girasol dress" }, categoria: "vestidos", precio: 1250, foto: "ropa-vestido-amarillo", tallas: { S: false, M: true, L: true, XL: true } },
  { id: "crochet", nombre: { es: "Vestido Crochet", en: "Crochet dress" }, categoria: "vestidos", precio: 1490, foto: "ropa-vestido-blanco", tallas: { S: true, M: true, L: true, XL: false } },
  { id: "oxford", nombre: { es: "Camisa Oxford", en: "Oxford shirt" }, categoria: "camisas", precio: 890, foto: "ropa-camisa-blanca", tallas: { S: true, M: true, L: true, XL: true } },
  { id: "lino", nombre: { es: "Camisa de lino", en: "Linen shirt" }, categoria: "camisas", precio: 950, foto: "ropa-camisa-azul", tallas: { S: true, M: false, L: true, XL: true } },
];

export const envios = [
  { id: "managua", nombre: { es: "Envío en Managua", en: "Delivery in Managua" }, detalle: "C$ 80 · 24 h", costo: 80 },
  { id: "tienda", nombre: { es: "Retiro en tienda", en: "Store pickup" }, detalle: { es: "Gratis", en: "Free" }, costo: 0 },
];

export const pagos = [
  { id: "entrega", nombre: { es: "Pago al recibir", en: "Cash on delivery" } },
  { id: "transferencia", nombre: { es: "Transferencia", en: "Bank transfer" } },
];
