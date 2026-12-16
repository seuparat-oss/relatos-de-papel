import users from "../../data/users.json";

const listaUsuarios = Array.isArray(users) ? users : users.users ?? [];

export function autenticarUsuarioJson({ email = "", password = "" }) {
  const correoNormalizado = email.trim().toLowerCase();

  const usuarioEncontrado = listaUsuarios.find(
    (u) =>
      (u.email ?? u.correo ?? "").trim().toLowerCase() === correoNormalizado &&
      u.password === password
  );

  if (!usuarioEncontrado) return null;

  const { password: _, ...datosSeguros } = usuarioEncontrado;
  return {
    ...datosSeguros,
    nombre: datosSeguros.nombre ?? datosSeguros.name ?? datosSeguros.email,
  };
}