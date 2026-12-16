import { useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// funciones de validacion para usuarios desde archivo json users.json
import { validarCredencialesFormulario } from "../utils/sesiones/validacionesSesion";
import { autenticarUsuarioJson } from "../utils/sesiones/autenticacion";
import { notificarMensaje } from "../utils/notificaciones";
import usersData from "../data/users.json";

// Estado y validación del formulario de inicio de sesión.
export function useInicioSesion(onLogin = () => {}) {
  const navigate = useNavigate();
  const location = useLocation();

  // controles de formulario que intervienen en validacion
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mantenerSesion, setMantenerSesion] = useState(false);
  const [errores, setErrores] = useState({});
  const ultimoMensajeRef = useRef("");

  const listaUsuarios = Array.isArray(usersData)
    ? usersData
    : usersData.users ?? [];

  // valida acciones en formulario
  const manejarSubmit = (e) => {
    e.preventDefault();

    const erroresDetectados = validarCredencialesFormulario({
      email,
      password,
    });
    setErrores(erroresDetectados);

    const mensajesError = Object.values(erroresDetectados);
    if (mensajesError.length > 0) {
      ultimoMensajeRef.current = "";
      notificarMensaje("error", mensajesError.join(" "), ultimoMensajeRef);
      return;
    }

    const correoLimpio = email.trim().toLowerCase();
    const usuarioPorCorreo = listaUsuarios.find(
      (u) => (u.email ?? u.correo ?? "").trim().toLowerCase() === correoLimpio
    );

    const usuarioEncontrado = autenticarUsuarioJson({ email, password });

    if (!usuarioEncontrado) {
      const esClaveInvalida = Boolean(usuarioPorCorreo);
      const mensajeFallo = esClaveInvalida
        ? "Clave inválida."
        : "Correo o contraseña incorrectos.";

      setErrores({ password: mensajeFallo });
      ultimoMensajeRef.current = "";
      notificarMensaje("error", mensajeFallo, ultimoMensajeRef);
      return;
    }

    const nombreUsuario =
      usuarioEncontrado.nombre ??
      usuarioEncontrado.name ??
      usuarioEncontrado.email;

    ultimoMensajeRef.current = "";
    notificarMensaje(
      "success",
      `¡Bienvenido/a, ${nombreUsuario}! Sesión iniciada.`,
      ultimoMensajeRef,
    );

    const sesionUsuario = {
      ...usuarioEncontrado,
      mantenerSesion,
    };

    onLogin(sesionUsuario);

    const destino = location.state?.from || "/perfil";
    setTimeout(() => {
      navigate(destino, { replace: true });
    }, 350);
  };

  return {
    mostrarPassword,
    setMostrarPassword,
    email,
    setEmail,
    password,
    setPassword,
    mantenerSesion,
    setMantenerSesion,
    errores,
    setErrores,
    manejarSubmit,
  };
}

export default useInicioSesion;
