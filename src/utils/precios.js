// Precio unitario de un ítem del carrito / libro.
// Usa precioNumerico si existe; si no, extrae el número del texto de precio ("$12.50").
export function obtenerPrecioUnitario(item) {
  return typeof item.precioNumerico === "number"
    ? item.precioNumerico
    : parseFloat(String(item.precio ?? "0").replace(/[^0-9.]/g, "")) || 0;
}
