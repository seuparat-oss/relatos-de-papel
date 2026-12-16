import { useNavigate } from "react-router-dom";
import { useResumenCarrito } from "../../hooks/useResumenCarrito";
import { obtenerPrecioUnitario } from "../../utils/precios";
import "../../styles/catalogo.css";

function Checkout({ usuario, carrito = [], onCompletarPedido }) {
  const navigate = useNavigate();

  const { subtotal } = useResumenCarrito(carrito);

  const envio = carrito.length > 0 ? 3.5 : 0;
  const total = subtotal + envio;

  const handlePagar = (e) => {
    e.preventDefault();
    if (carrito.length === 0) return;

    const nuevoPedido = {
      id: `ORD-${Date.now()}`,
      userId: usuario.id,
      date: new Date().toISOString().slice(0, 10),
      items: carrito.map((item) => ({
        bookId: item.id,
        title: item.titulo,
        quantity: item.cantidad || 1,
        price: item.precioNumerico,
      })),
      total: Number(total.toFixed(2)),
      status: "Confirmado",
    };

    // 1. window.alert confirmando el pedido
    window.alert(
      `¡Pedido ${nuevoPedido.id} confirmado! Gracias por tu compra.`
    );
    // 2. Vaciado del carrito (y guardado del pedido)
    onCompletarPedido?.(nuevoPedido);
    // 3. Redirección a la página principal (/catalogo)
    navigate("/catalogo", { replace: true });
  };

  return (
    <section className="container py-5" style={{ maxWidth: "760px" }}>
      <h2 className="mb-4" style={{ fontFamily: "Lora, serif" }}>
        Checkout
      </h2>

      {carrito.length === 0 ? (
        <div>
          <p>Tu carrito está vacío.</p>
          <button
            type="button"
            className="btn-catalogo btn-secundario"
            style={{ maxWidth: "220px" }}
            onClick={() => navigate("/catalogo")}
          >
            Volver al catálogo
          </button>
        </div>
      ) : (
        <form onSubmit={handlePagar} className="card p-4 border-0 shadow-sm">
          <h5 className="mb-3">Resumen de compra</h5>

          <ul className="list-group list-group-flush mb-3">
            {carrito.map((item) => {
              const cantidad = item.cantidad || 1;
              const unitario = obtenerPrecioUnitario(item);
              return (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between px-0"
                >
                  <span>
                    {item.titulo} × {cantidad}
                  </span>
                  <strong>${(unitario * cantidad).toFixed(2)}</strong>
                </li>
              );
            })}
          </ul>

          <div className="d-flex justify-content-between mb-1">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>Envío</span>
            <span>${envio.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between fs-5 fw-bold border-top pt-2 mb-4">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button type="submit" className="btn-catalogo btn-primario">
            Confirmar y pagar
          </button>
        </form>
      )}
    </section>
  );
}

export default Checkout;