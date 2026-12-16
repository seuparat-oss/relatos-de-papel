import { Link } from "react-router-dom";
import BotonCarrito from "./BotonCarrito";
import SearchBox from "./SearchBox";
import PerfilButton from "./PerfilButton";
import { BookLogoIcon } from "../Icons/Icons";
import "./NavCarrito.css";

function NavCarrito({
  totalItems = 0,
  busqueda = "",
  usuario = null,
  onBuscar,
  onAbrirCarrito,
  onIrPerfil,
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/catalogo" className="brand-logo">
          <span className="brand-icon" aria-hidden="true">
            <BookLogoIcon width={24} height={24} />
          </span>
          <span className="brand-name">Relatos de Papel</span>
        </Link>

        <SearchBox
          busqueda={busqueda}
          onBuscar={onBuscar}
          placeholder="Busca un libro por su título"
        />

        <div className="topbar-actions">
          <PerfilButton usuario={usuario} onIrPerfil={onIrPerfil} />

          <BotonCarrito
            totalItems={totalItems}
            onAbrirCarrito={onAbrirCarrito}
          />
        </div>
      </div>
    </header>
  );
}

export default NavCarrito;