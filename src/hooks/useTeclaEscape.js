import { useEffect } from "react";

// Ejecuta `alPresionar` cuando se pulsa Escape, solo mientras `activo` sea true.
export function useTeclaEscape(activo, alPresionar) {
  useEffect(() => {
    if (!activo) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        alPresionar?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activo, alPresionar]);
}

export default useTeclaEscape;
