import { useMemo } from "react";
import { booksData } from "../data/booksData";

// Libros marcados como destacados (featured), formateados para las tarjetas.
const destacados = booksData
  .filter((libro) => libro.featured)
  .map((libro) => {
    const precioNum = Number(libro.price) || 0;
    return {
      id: libro.id,
      titulo: libro.title ?? libro.titulo,
      genero: libro.genre ?? libro.genero ?? "",
      categoria: (libro.genre ?? libro.genero ?? "").toUpperCase(),
      autor: libro.author ?? libro.autor,
      precio: `$${precioNum.toFixed(2)}`,
      colorFondo: libro.cover?.background || "#304938",
      colorTexto: libro.cover?.color || "#F6F1E7",
    };
  });

// Devuelve los destacados del género indicado ("Todos" = sin filtro).
// useMemo: solo se vuelve a filtrar cuando cambia el género.
export function useLibrosDestacados(genero = "Todos") {
  return useMemo(
    () =>
      genero === "Todos"
        ? destacados
        : destacados.filter((libro) => libro.genero === genero),
    [genero]
  );
}

export default useLibrosDestacados;
