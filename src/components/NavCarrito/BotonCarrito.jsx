import { BagIcon } from "../Icons/Icons";

function BotonCarrito({ totalItems = 0, onAbrirCarrito }) {
  return (
    <button
      type="button"
      className="carrito-pill"
      onClick={onAbrirCarrito}
      aria-label={`Abrir carrito, ${totalItems} libros`}
    >
      <span className="carrito-icon" aria-hidden="true">
        <BagIcon width={16} height={16} />
      </span>
      <span>Carrito</span>
      <span className="carrito-badge">{totalItems}</span>
    </button>
  );
}

export default BotonCarrito;