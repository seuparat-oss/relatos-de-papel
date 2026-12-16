import { createContext } from "react";

// Objeto del contexto de la tienda.
// Separado del Provider para que Fast Refresh funcione correctamente.
export const TiendaContext = createContext(null);
