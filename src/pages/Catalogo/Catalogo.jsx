import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LibrosCatalogo from "../../components/LibrosCatalogo/LibrosCatalogo";
import ExploraGenero from "../../components/ExploraGenero/ExploraGenero";
import { useCatalogo } from "../../hooks/useCatalogo";
import "../../styles/sesion.css";

function Catalogo({ busqueda = "" }) {
  const [avisoLibro, setAvisoLibro]     = useState("");
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");
  const navigate = useNavigate();

  const libros = useCatalogo(busqueda, generoSeleccionado);

  const handleSeleccionarLibro = (libro) => {
    setAvisoLibro(`Abriendo la vista de libro de «${libro.titulo}»`);
    navigate(`/libro/${libro.id}`);
  };

  return (
    <section className="container-fluid p-0 sesion-seccion">
      <div className="catalogo-header">
        <div>
          <h6 className="subtitulo-seccion alinear-izquierda mb-1">
            CATÁLOGO
          </h6>
          <h2 className="catalogo-titulo-principal alinear-izquierda">
            Libros para ti
          </h2>
        </div>
        <span className="catalogo-contador">
          {libros.length} {libros.length === 1 ? "libro" : "libros"}
        </span>
      </div>

      <ExploraGenero
        generoActivo={generoSeleccionado}
        onSeleccionarGenero={setGeneroSeleccionado}
      />

      {avisoLibro && (
        <div className="aviso-vista-libro" role="status" aria-live="polite">
          <span>{avisoLibro}</span>
          <button
            type="button"
            className="aviso-cerrar"
            onClick={() => setAvisoLibro("")}
            aria-label="Cerrar aviso"
          >
            ×
          </button>
        </div>
      )}

      {libros.length === 0 ? (
        <p className="mt-4">
          No se encontraron libros
          {busqueda ? ` con el título «${busqueda}»` : ""}
          {generoSeleccionado !== "Todos" ? ` en el género «${generoSeleccionado}»` : ""}.
        </p>
      ) : (
        <div className="catalogo-grid sesion-fila">
          {libros.map((libro) => (
            <LibrosCatalogo
              key={libro.id}
              titulo={libro.titulo}
              categoria={libro.categoria}
              autor={libro.autor}
              precio={libro.precio}
              colorFondo={libro.colorFondo}
              colorTexto={libro.colorTexto}
              onSeleccionar={() => handleSeleccionarLibro(libro)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Catalogo;