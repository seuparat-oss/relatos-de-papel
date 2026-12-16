import { useState } from "react";
import "./ExploraGenero.css";

const GENEROS = [
  "Todos",
  "Novela",
  "Ensayo",
  "Poesía",
  "Infantil",
  "Clásicos",
];

function ExploraGenero({ generoActivo, onSeleccionarGenero }) {
  const [generoInterno, setGeneroInterno] = useState("Todos");

  const actual = generoActivo ?? generoInterno;

  const manejarSeleccion = (genero) => {
    if (!generoActivo) {
      setGeneroInterno(genero);
    }
    if (onSeleccionarGenero) {
      onSeleccionarGenero(genero);
    }
  };

  return (
    <section
      className="explora-genero-bar py-3"
      aria-label="Explora por género"
    >
      <div className="container">
        <br />
        <div className="explora-genero-inner d-flex align-items-center gap-3">
          <span className="explora-genero-label">Explora por género</span>

          <div
            className="explora-genero-lista d-flex align-items-center gap-2"
            role="group"
            aria-label="Filtros por género literario"
          >
            {GENEROS.map((genero) => {
              const activo = actual === genero;

              return (
                <button
                  key={genero}
                  type="button"
                  className={`btn-genero ${activo ? "is-active" : ""}`}
                  aria-pressed={activo}
                  onClick={() => manejarSeleccion(genero)}
                >
                  {genero}
                </button>
              );
            })}
          </div>
        </div>
        <br />
      </div>
    </section>
  );
}

export default ExploraGenero;