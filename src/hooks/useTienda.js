import { useContext } from "react";
import { TiendaContext } from "../context/contextoTienda";

// Custom hook que consume TiendaContext mediante useContext
export function useTienda() {
  const context = useContext(TiendaContext);
  if (!context) {
    throw new Error("useTienda debe utilizarse dentro de un TiendaProvider");
  }
  return context;
}

export default useTienda;
