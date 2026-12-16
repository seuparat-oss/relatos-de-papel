/** Portada dibujada con los colores del libro (book.cover o colorFondo/colorTexto). `mini` para listas. */
export default function BookCover({
  book,
  mini = false,
  className = "",
  symbol = false,
  style,
}) {
  if (!book) return null;

  const background =
    book.cover?.background ?? book.colorFondo ?? book.background;
  const color =
    book.cover?.color ?? book.colorTexto ?? book.color;

  const title = book.title ?? book.titulo ?? "";
  const genre = book.genre ?? book.categoria ?? "";

  const portadaStyle = {
    ...(background ? { backgroundColor: background } : {}),
    ...(color ? { color } : {}),
    ...style,
  };

  if (mini) {
    return (
      <div
        className={`libro-portada rp-portada--mini ${className}`.trim()}
        style={portadaStyle}
        aria-hidden="true"
      >
        <span className="portada-titulo">{title}</span>
      </div>
    );
  }

  return (
    <div
      className={`libro-portada ${className}`.trim()}
      style={portadaStyle}
      aria-hidden="true"
    >
      {symbol && (
        <div
          className="libro-simbolo"
          style={{
            position: "relative",
            display: "block",
            marginBottom: "3.5rem",
          }}
          aria-hidden="true"
        />
      )}
      <span className="portada-titulo">{title}</span>
      {genre && <span className="portada-categoria">{genre}</span>}
    </div>
  );
}