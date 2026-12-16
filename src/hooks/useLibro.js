import { useTienda } from "./useTienda";
import { booksData as listalibros } from "../data/booksData";

// Busca un libro por id y prepara los datos que necesita la vista de detalle.
export function useLibro(id) {
  const { carrito, agregarLibro } = useTienda();

  const rawLibros = Array.isArray(listalibros)
    ? listalibros
    : listalibros.books ?? [];

  const libro = rawLibros.find((item) => String(item.id) === String(id));

  if (!libro) {
    return { libro: null, agregarLibro };
  }

  const precioNum =
    typeof libro.price === "number" ? libro.price : Number(libro.price) || 0;
  const precioFormateado = `$${precioNum.toFixed(2)}`;
  const enCarrito = carrito.find((item) => String(item.id) === String(libro.id));
  const descripcion = libro.description || libro.descripcion || libro.synopsis;

  const libroParaCarrito = {
    id: libro.id,
    titulo: libro.title,
    autor: libro.author,
    precio: precioFormateado,
    precioNumerico: precioNum,
    colorFondo: libro.cover?.background || "#304938",
    colorTexto: libro.cover?.color || "#F6F1E7",
  };

  return {
    libro,
    precioFormateado,
    enCarrito,
    descripcion,
    libroParaCarrito,
    agregarLibro,
  };
}

export default useLibro;
