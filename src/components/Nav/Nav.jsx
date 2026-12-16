import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTienda } from "../../hooks/useTienda";
import "./Nav.css";

function Nav() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const navigate = useNavigate();
  const { usuario, totalItems, setCarritoAbierto } = useTienda();

  const cerrarMenu = () => setMenuAbierto(false);

  const manejarCarrito = () => {
    cerrarMenu();
    navigate("/catalogo");
    setCarritoAbierto(true);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-crema bg-crema py-3">
      <div className="container">
        <Link
          className="navbar-brand titulo-seccion d-inline-flex align-items-center gap-2 m-0"
          to="/"
          onClick={cerrarMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="none"
            stroke="#b54b23"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M2 6s3-2 6-2 4 2 4 2v14s-1-2-4-2-6 2-6 2V6z" />
            <path d="M22 6s-3-2-6-2-4 2-4 2v14s1-2 4-2 6 2 6 2V6z" />
          </svg>
          <span className="brand-title">Relatos de Papel</span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={menuAbierto}
          aria-label="Alternar navegación"
          onClick={() => setMenuAbierto((prev) => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div
          className={`collapse navbar-collapse ${menuAbierto ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav mx-auto my-3 my-lg-0 gap-2 gap-lg-3 align-items-center text-center">
            <li className="nav-item">
              <Link className="nav-link nav-item-link" to="/catalogo" onClick={cerrarMenu}>
                Catálogo
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link nav-item-link" to="/catalogo" onClick={cerrarMenu}>
                Novedades
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link nav-item-link" to="/catalogo" onClick={cerrarMenu}>
                Categorías
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link nav-item-link" to="/" onClick={cerrarMenu}>
                Nosotros
              </Link>
            </li>
          </ul>

          <div className="d-flex flex-row flex-wrap align-items-center justify-content-center gap-3 pt-2 pt-lg-0">
            <Link
              to={usuario ? "/perfil" : "/login"}
              className="nav-link nav-item-link px-2"
              onClick={cerrarMenu}
            >
              {usuario ? "Mi perfil" : "Ingresar"}
            </Link>
            <button className="btn-cart" type="button" onClick={manejarCarrito}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Carrito ( {totalItems} )</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;