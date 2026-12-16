export default function PerfilButton({ usuario = null, onIrPerfil }) {
  const inicialPerfil = (
    usuario?.nombre ??
    usuario?.name ??
    usuario?.email ??
    "R"
  )
    .toString()
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <button
      type="button"
      className="perfil-btn"
      onClick={onIrPerfil}
      title={usuario ? "Ir a mi perfil" : "Iniciar sesión"}
    >
      <span className="perfil-avatar">{inicialPerfil}</span>
      <span className="perfil-texto">
        {usuario ? "Mi perfil" : "Ingresar"}
      </span>
    </button>
  );
}