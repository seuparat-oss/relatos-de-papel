import { Link, useNavigate } from "react-router-dom";
import "./Perfil.css";

function parsearFecha(valor) {
  if (!valor) return 0;
  const str = String(valor).trim();
  const isoMatch = /^\d{4}-\d{2}-\d{2}$/.test(str)
    ? new Date(`${str}T00:00:00`)
    : new Date(str);
  return Number.isNaN(isoMatch.getTime()) ? 0 : isoMatch.getTime();
}

function formatearFechaCorta(fechaStr) {
  if (!fechaStr) return "[FECHA DE REGISTRO]";
  const str = String(fechaStr).trim();
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test(str)
    ? new Date(`${str}T00:00:00`)
    : new Date(str);

  if (Number.isNaN(fecha.getTime())) return str;

  const meses = [
    "ene",
    "feb",
    "mar",
    "abr",
    "may",
    "jun",
    "jul",
    "ago",
    "sep",
    "oct",
    "nov",
    "dic",
  ];
  return `${fecha.getDate()} ${meses[fecha.getMonth()]} ${fecha.getFullYear()}`;
}

function obtenerClaseEstado(estado = "") {
  const limpio = estado.toString().trim().toLowerCase();
  if (limpio.includes("prepar")) return "estado-preparando";
  if (limpio.includes("camino") || limpio.includes("enviad"))
    return "estado-camino";
  return "estado-entregado";
}
function formatearEstado(estado = "") {
  const texto = estado.toString().trim().replace(/_/g, " ").toLowerCase();
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function Perfil({ usuario, pedidos = [], onLogout = () => {} }) {
  const navigate = useNavigate();

  const nombreCompleto =
    usuario?.name ?? usuario?.nombre ?? "Lector de ejemplo";
  const primerNombre = nombreCompleto.trim().split(/\s+/)[0] || "Lector";
  const inicial = primerNombre.charAt(0).toUpperCase() || "L";
  const correo = usuario?.email ?? usuario?.correo ?? "lector@correo.com";
  const telefono = usuario?.phone ?? usuario?.telefono ?? "[TELÉFONO]";

  const direccionTexto =
    typeof usuario?.address === "object" && usuario?.address !== null
      ? [usuario.address.street, usuario.address.city]
          .filter(Boolean)
          .join(", ") || "[DIRECCIÓN, CIUDAD]"
      : usuario?.direccion ?? "[DIRECCIÓN, CIUDAD]";

  const clienteDesde = usuario?.memberSince
    ? formatearFechaCorta(usuario.memberSince)
    : usuario?.clienteDesde ?? "[FECHA DE REGISTRO]";

  const pedidosUsuario = pedidos.filter((p) => {
    if (!p.userId && !p.userEmail) return true;
    if (usuario?.id && p.userId) return String(p.userId) === String(usuario.id);
    if (usuario?.email && p.userEmail) {
      return p.userEmail.toLowerCase() === usuario.email.toLowerCase();
    }
    return true;
  });

  const ultimosCincoPedidos = [...pedidosUsuario]
    .sort(
      (a, b) =>
        parsearFecha(b.date ?? b.fecha) - parsearFecha(a.date ?? a.fecha)
    )
    .slice(0, 5);

  const handleCerrar = () => {
    onLogout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="perfil-page">
      {/* Barra superior */}
      <header className="perfil-topbar">
        <div className="perfil-topbar-inner">
          <Link to="/catalogo" className="perfil-brand">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M2 5.5C4.5 4.5 9.5 4.5 12 6.5V19.5C9.5 17.5 4.5 17.5 2 18.5V5.5Z" />
              <path d="M22 5.5C19.5 4.5 14.5 4.5 12 6.5V19.5C14.5 17.5 19.5 17.5 22 18.5V5.5Z" />
            </svg>
            <span>Relatos de Papel</span>
          </Link>

          <div className="perfil-actions">
            <Link to="/catalogo" className="perfil-brand">
              Seguir comprando
            </Link>
            <button
              type="button"
              className="perfil-logout-btn"
              onClick={handleCerrar}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="perfil-container">
        <div className="perfil-header">
          <div className="perfil-avatar-circulo" aria-hidden="true">
            {inicial}
          </div>
          <div>
            <span className="perfil-kicker">MI PERFIL</span>
            <h1 className="perfil-saludo">Hola, {primerNombre}</h1>
          </div>
        </div>

        <div className="perfil-grid">
          {/* Columna izquierda: Datos personales */}
          <aside className="perfil-datos-card">
            <h2 className="perfil-card-titulo">Datos personales</h2>

            <div className="perfil-dato-item">
              <span className="perfil-dato-label">Nombre</span>
              <span className="perfil-dato-valor">{nombreCompleto}</span>
            </div>

            <div className="perfil-dato-item">
              <span className="perfil-dato-label">Correo electrónico</span>
              <span className="perfil-dato-valor">{correo}</span>
            </div>

            <div className="perfil-dato-item">
              <span className="perfil-dato-label">Teléfono</span>
              <span className="perfil-dato-valor">{telefono}</span>
            </div>

            <div className="perfil-dato-item">
              <span className="perfil-dato-label">Dirección de envío</span>
              <span className="perfil-dato-valor">{direccionTexto}</span>
            </div>

            <div className="perfil-dato-item mb-0">
              <span className="perfil-dato-label">Cliente desde</span>
              <span className="perfil-dato-valor">{clienteDesde}</span>
            </div>
          </aside>

          {/* Columna derecha: Últimos 5 pedidos */}
          <section className="perfil-pedidos-col">
            <div className="perfil-pedidos-header">
              <h2 className="perfil-pedidos-titulo">Últimos 5 pedidos</h2>
              <span className="perfil-pedidos-orden">
                Del más reciente al más antiguo
              </span>
            </div>

            <div className="perfil-tabla-wrap">
              <table className="perfil-tabla">
                <thead>
                  <tr>
                    <th>Pedido</th>
                    <th>Fecha</th>
                    <th>Libros</th>
                    <th className="text-end">Total</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {ultimosCincoPedidos.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="perfil-tabla-vacia">
                        Aún no tienes pedidos registrados.
                      </td>
                    </tr>
                  ) : (
                    ultimosCincoPedidos.map((pedido, idx) => {
                      const codigo =
                        pedido.code ??
                        pedido.numero ??
                        pedido.id ??
                        `#RP-000${idx + 1}`;
                      const fechaTexto = pedido.date
                        ? formatearFechaCorta(pedido.date)
                        : pedido.fecha ?? "";
                      const cantidadLibros = Array.isArray(pedido.items)
                        ? pedido.items.reduce(
                            (sum, it) => sum + (it.quantity || it.cantidad || 1),
                            0
                          )
                        : pedido.librosCount ?? pedido.libros ?? 1;
                      const etiquetaLibros = `${cantidadLibros} ${
                        cantidadLibros === 1 ? "libro" : "libros"
                      }`;
                      const totalTexto =
                        typeof pedido.total === "number"
                          ? `$${pedido.total.toFixed(2)}`
                          : pedido.total ?? "[TOTAL]";
                      const estadoTexto =
                        pedido.status ?? pedido.estado ?? "Entregado";

                      return (
                        <tr key={pedido.id ?? codigo}>
                          <td className="pedido-codigo">#{codigo}</td>
                          <td className="pedido-fecha">#{fechaTexto}</td>
                          <td className="pedido-libros">#{etiquetaLibros}</td>
                          <td className="pedido-total text-end">{totalTexto}</td>
                          <td>
                            <span
                              className={`pedido-badge ${obtenerClaseEstado(
                                estadoTexto
                              )}`}
                            >
                              {formatearEstado(estadoTexto)}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Perfil;