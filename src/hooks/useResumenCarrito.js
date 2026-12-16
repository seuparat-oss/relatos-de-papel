import { useMemo } from "react";
import { obtenerPrecioUnitario } from "../utils/precios";

// Subtotal en dinero y cantidad total de unidades de una lista de ítems del carrito.
export function useResumenCarrito(items = []) {
  return useMemo(() => {
    const subtotal = items.reduce(
      (acc, item) => acc + obtenerPrecioUnitario(item) * (item.cantidad || 1),
      0
    );
    const totalItems = items.reduce(
      (acc, item) => acc + (item.cantidad || 1),
      0
    );
    return { subtotal, totalItems };
  }, [items]);
}

export default useResumenCarrito;
