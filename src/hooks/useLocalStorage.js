import { useEffect, useState } from "react";

// useState que además guarda el valor en localStorage,
// para que se mantenga al recargar la página.
export function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = window.localStorage.getItem(clave);
      return guardado !== null ? JSON.parse(guardado) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(clave, JSON.stringify(valor));
    } catch {
      // localStorage no disponible (modo privado, cuota llena...): se ignora
    }
  }, [clave, valor]);

  return [valor, setValor];
}

export default useLocalStorage;
