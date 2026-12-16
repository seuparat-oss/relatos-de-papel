const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarCredencialesFormulario({ email = "", password = "" }) {
  const errores = {};
  const correoLimpio = email.trim();

  if (!correoLimpio) {
    errores.email = "Ingresa tu correo electrónico.";
  } else if (!REGEX_CORREO.test(correoLimpio)) {
    errores.email = "El correo electrónico no tiene un formato válido.";
  }

  if (!password.trim()) {
    errores.password = "Ingresa tu contraseña.";
  }

  return errores;
}