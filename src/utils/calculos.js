// src/utils/calculos.js

// ✅ FUNCIÓN AUXILIAR (no es componente, no retorna JSX)
export function calcularDescuento(precio) {
  return precio * 0.9
}

// Puedes agregar más funciones aquí en el futuro
export function calcularIVA(precio) {
  return precio * 1.21
}

export function formatearMoneda(numero) {
  return `$${numero.toFixed(2)}`
}