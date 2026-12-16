import { useEffect } from "react";

const TITULO_BASE = "Relatos de Papel";

// Cambia el título de la pestaña del navegador.
// Sin título (null) deja solo el nombre de la tienda.
export function useDocumentTitle(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · ${TITULO_BASE}` : TITULO_BASE;
  }, [titulo]);
}

export default useDocumentTitle;
