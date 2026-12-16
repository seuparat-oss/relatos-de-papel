import { useDeferredValue, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Nav from "../../components/Nav/Nav";
import BookCover from "../../components/BookCover/BookCover";
import ExploraGenero from "../../components/ExploraGenero/ExploraGenero";
import LibrosCatalogo from "../../components/LibrosCatalogo/LibrosCatalogo";
import FooterLanding from "../../components/FooterLanding/FooterLanding";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLibrosDestacados } from "../../hooks/useLibrosDestacados";
import "../../styles/catalogo.css";
import "./Landing.css";

function Landing({ onBuscar = () => {} }) {
  const [termino, setTermino] = useState("");
  const navigate = useNavigate();

  // El género elegido se recuerda al recargar la página
  const [genero, setGenero] = useLocalStorage("rp_genero", "Todos");

  useDocumentTitle(null); // título por defecto: "Relatos de Papel"

  // useDeferredValue: el botón de género responde al instante y la lista
  // de recomendados se vuelve a filtrar con prioridad baja.
  const generoDiferido = useDeferredValue(genero);
  const filtrando = genero !== generoDiferido;
  const recomendados = useLibrosDestacados(generoDiferido);

  const manejarBusqueda = (e) => {
    e.preventDefault();
    onBuscar(termino.trim());
    navigate("/catalogo");
  };

  const irACatalogo = (e, filtro = "") => {
    e.preventDefault();
    onBuscar(filtro);
    navigate("/catalogo");
  };

  const irDirectoACatalogo = () => navigate("/catalogo");

  const manejarTecla = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate("/catalogo");
    }
  };

  return (
    <>
      <Nav />

      <main>
        {/* Portada */}
        <section className="container-fluid p-0 landing-libros landing-full-height">
          <div className="row g-0 landing-full-height">
            {/* Columna izquierda */}
            <div className="col-lg-6 portada-crema d-flex justify-content-center align-items-center p-4 p-md-5">
              <div className="w-100 contenido-introduccion">
                <h6 className="subtitulo-seccion tamano-2 alinear-izquierda mb-2">
                  Librería online . Envío a todo el país
                </h6>

                <h1 className="titulo-seccion tamano-6 alinear-izquierda mb-3">
                  Cada libro guarda una historia que te está esperando.
                </h1>

                <p className="text-muted tamano-2 alinear-izquierda mb-4">
                  Descubre novelas, ensayos, poesía y literatura infantil seleccionados
                  por lectores apasionados. Compra en minutos y recíbelos en tu puerta.
                </p>

                <form className="w-100" role="search" onSubmit={manejarBusqueda}>
                  <div className="d-flex align-items-center gap-2 mb-3 buscador-fila">
                    <label htmlFor="txt_buscar" className="visually-hidden">
                      Buscar libros
                    </label>
                    <input
                      type="text"
                      className="form-control input-papel flex-grow-1"
                      id="txt_buscar"
                      placeholder="Busca por título, autor o ISBN"
                      value={termino}
                      onChange={(e) => setTermino(e.target.value)}
                    />

                    <button
                      type="submit"
                      className="btn btn-secundario flex-shrink-0"
                    >
                      Buscar
                    </button>
                  </div>

                  <p className="alinear-izquierda tamano-1 populares-links mb-0">
                    Populares:{" "}
                    <a href="#catalogo" onClick={(e) => irACatalogo(e, "")}>
                      Ver catálogo
                    </a>{" "}
                    <a href="#novelas" onClick={(e) => irACatalogo(e, "río")}>
                      El río
                    </a>{" "}
                    <a href="#ensayos" onClick={(e) => irACatalogo(e, "mapas")}>
                      Mapas
                    </a>
                  </p>
                </form>
              </div>
            </div>

            {/* Columna derecha: libros centrados verticalmente y alineados abajo entre sí */}
            <div className="col-lg-6 portada-crema d-flex flex-column justify-content-center align-items-center p-4 p-md-5">
              <div className="estante-libros">
                <div
                  role="button"
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                  onClick={irDirectoACatalogo}
                  onKeyDown={manejarTecla}
                >
                  <BookCover
                    className="portada-izq"
                    book={{
                      title: (
                        <>
                          El río que
                          <br />
                          no dormía
                        </>
                      ),
                      genre: "NOVELA",
                      colorFondo: "#2F4A3A",
                      colorTexto: "#F6F1E7",
                    }}
                  />
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                  onClick={irDirectoACatalogo}
                  onKeyDown={manejarTecla}
                >
                  <BookCover
                     symbol
                    className="portada-centro"
                    book={{
                      title: (
                        <>
                          Mapas de
                          <br />
                          la memoria
                        </>
                      ),
                      genre: "ENSAYO",
                      colorFondo: "#B4532A",
                      colorTexto: "#FFF7EC",
                    }}
                  />
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  style={{ cursor: "pointer" }}
                  onClick={irDirectoACatalogo}
                  onKeyDown={manejarTecla}
                >
                  <BookCover
                    className="portada-der"
                    book={{
                      title: (
                        <>
                          Versos de
                          <br />
                          lluvia
                        </>
                      ),
                      genre: "POESÍA",
                      colorFondo: "#E9C46A",
                      colorTexto: "#1F1B16",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Géneros */}
        <ExploraGenero
          generoActivo={genero}
          onSeleccionarGenero={setGenero}
        />

        {/* Recomendados de la semana */}
        <section id="novedades" className="container landing-recomendados">
          <div className="catalogo-header">
            <div>
              <h2 className="catalogo-titulo-principal alinear-izquierda mb-1">
                Recomendados de la semana
              </h2>
              <p className="landing-mostrando mb-0">Mostrando: {genero}</p>
            </div>
            <Link
              to="/catalogo"
              className="landing-ver-todo"
              onClick={() => onBuscar("")}
            >
              Ver todo el catálogo →
            </Link>
          </div>

          {recomendados.length === 0 ? (
            <p className="landing-mostrando mt-4">
              No hay recomendados de {generoDiferido} esta semana.
            </p>
          ) : (
            <div
              className={`catalogo-grid${filtrando ? " landing-filtrando" : ""}`}
            >
              {recomendados.map((libro) => (
                <LibrosCatalogo
                  key={libro.id}
                  titulo={libro.titulo}
                  categoria={libro.categoria}
                  autor={libro.autor}
                  precio={libro.precio}
                  colorFondo={libro.colorFondo}
                  colorTexto={libro.colorTexto}
                  onSeleccionar={() => navigate(`/libro/${libro.id}`)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Beneficios, boletín y pie de página */}
      <FooterLanding />
    </>
  );
}

export default Landing;