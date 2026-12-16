import { useMemo } from "react";
import { booksData as listalibros } from "../data/booksData";

const normalizarTexto = (texto = "") =>
  texto
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

// Devuelve los libros del catálogo filtrados por título y género,
// ya formateados para mostrarse en las tarjetas.
export function useCatalogo(busqueda = "", generoSeleccionado = "Todos") {
  return useMemo(() => {
    const rawLibros = Array.isArray(listalibros)
      ? listalibros
      : listalibros.books ?? [];

    const termino = normalizarTexto(busqueda);
    const generoFiltro = normalizarTexto(generoSeleccionado);

    const librosFiltrados = rawLibros.filter((item) => {
      const tituloItem = normalizarTexto(item.title ?? item.titulo);
      const generoItem = normalizarTexto(item.genre ?? item.genero);

      const coincideBusqueda = !termino || tituloItem.includes(termino);
      const coincideGenero =
        !generoFiltro ||
        generoFiltro === "todos" ||
        generoItem.includes(generoFiltro);

      return coincideBusqueda && coincideGenero;
    });

    const libros = librosFiltrados.map((item) => {
      const precioNum =
        typeof item.price === "number" ? item.price : Number(item.price) || 0;
      const precioFormateado =
        typeof item.price === "number" || !Number.isNaN(Number(item.price))
          ? `$${precioNum.toFixed(2)}`
          : "[PRECIO]";

      return {
        id: item.id,
        titulo: item.title ?? item.titulo,
        categoria: (item.genre ?? item.genero ?? "").toUpperCase(),
        autor: item.author ?? item.autor,
        precio: precioFormateado,
        precioNumerico: precioNum,
        colorFondo: item.cover?.background || "#304938",
        colorTexto: item.cover?.color || "#F6F1E7",
        raw: item,
      };
    });

    return libros;
  }, [busqueda, generoSeleccionado]);
}

export default useCatalogo;
