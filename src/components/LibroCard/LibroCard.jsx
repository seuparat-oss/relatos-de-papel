import BookCover from "../BookCover/BookCover";

export default function LibroCard({ libro, onVerDetalle, onAgregar }) {
  return (
    <article className="libro-card">
      <BookCover book={libro} />
      <div className="libro-info">
        <h3 className="libro-titulo">{libro.titulo}</h3>
        <p className="libro-autor">{libro.autor}</p>
        <p className="libro-precio">${libro.precio}</p>
        <div className="libro-acciones">
          {onVerDetalle && (
            <button
              type="button"
              className="btn-catalogo"
              onClick={() => onVerDetalle(libro)}
            >
              Ver detalle
            </button>
          )}
          {onAgregar && (
            <button
              type="button"
              className="btn-catalogo"
              onClick={() => onAgregar(libro)}
            >
              Agregar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}