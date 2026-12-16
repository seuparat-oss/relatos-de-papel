import BookCover from "../../components/BookCover/BookCover";
import { useInicioSesion } from "../../hooks/useInicioSesion";

// llamada a estilo css de sesion
import "../../styles/sesion.css";

function Login({ onLogin = () => {} }) {
  const {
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
  } = useInicioSesion(onLogin);

  return (
    <section className="container-fluid p-0 sesion-seccion">
      <div className="row g-0 sesion-fila">
        {/* Columna izquierda */}
        <div className="col-lg-6 portada-bosque d-flex flex-column justify-content-between p-4 p-md-5 text-white sesion-columna-izquierda">
          <div className="d-flex align-items-center gap-2 bajar-titulo-marca">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              fill="none"
              stroke="#e5b14a"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M2 6s3-2 6-2 4 2 4 2v14s-1-2-4-2-6 2-6 2V6z" />
              <path d="M22 6s-3-2-6-2-4 2-4 2v14s1-2 4-2 6 2 6 2V6z" />
            </svg>
            <span className="fw-semibold fs-5 sesion-marca-texto">
              Relatos de Papel
            </span>
          </div>

          <div className="d-flex align-items-end gap-3 ps-md-4 espacio-bajar-libros mb-auto">
            <BookCover
              className="portada-mostaza pos-libro-izq"
              book={{
                title: (
                  <>
                    Versos de
                    <br />
                    lluvia
                  </>
                ),
              }}
            />

            <BookCover
              className="portada-tomate pos-libro-centro"
              book={{
                title: (
                  <>
                    Mapas de la
                    <br />
                    memoria
                  </>
                ),
              }}
            />

            <BookCover
              className="portada-blanco pos-libro-der"
              book={{
                title: (
                  <>
                    Cartas al
                    <br />
                    porvenir
                  </>
                ),
              }}
            />
          </div>

          <div className="bloque-texto-inferior espacio-vertical-amplio sesion-bloque-inferior">
            <p className="alinear-izquierda tamano-6 mb-2 fuente-fraunces titulo-esperando sesion-titulo-esperando">
              Tu biblioteca te estaba
              <br />
              esperando.
            </p>

            <p className="alinear-izquierda tamano-1 mb-0 sesion-subtitulo-intro">
              Entra para ver tus pedidos, tu lista de deseos y las
              recomendaciones que elegimos para ti.
            </p>
          </div>
        </div>

        {/* Columna derecha: formulario */}
        <div className="col-lg-6 portada-crema d-flex align-items-center justify-content-center p-4 p-md-5 sesion-columna-derecha">
          <div className="w-100 sesion-contenedor-form">
            <h6 className="subtitulo-seccion alinear-izquierda mb-2 sesion-bienvenida">
              BIENVENIDO DE VUELTA
            </h6>
            <p className="titulo-seccion tamano-6 alinear-izquierda">
              Inicia sesión
            </p>
            <p className="text-muted alinear-izquierda mb-4">
              Usa el correo y la contraseña de tu cuenta.
            </p>

            <form className="w-100" onSubmit={manejarSubmit} noValidate>
              {/* Correo electrónico */}
              <div className="mb-3">
                <label htmlFor="email" className="label-campo">
                  Correo electrónico
                </label>
                <input
                  type="email"
                 className={`form-control input-papel ${
                    errores.email ? "is-invalid" : ""
                  }`}
                  id="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errores.email) {
                      setErrores((prev) => ({ ...prev, email: "" }));
                    }
                  }}
                />
                {errores.email && (
                  <div className="invalid-feedback d-block text-start">
                    {errores.email}
                  </div>
                )}
              </div>

              {/* Contraseña */}
              <div className="mb-3">
                <div className="encabezado-password">
                  <label
                    htmlFor="password"
                    className="label-campo etiqueta-password"
                  >
                    Contraseña
                  </label>
                  <a href="#recuperar" className="enlace-olvidaste">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>

                <div
                  className={`caja-password ${
                    errores.password ? "is-invalid" : ""
                  }`}
                >
                  <input
                    type={mostrarPassword ? "text" : "password"}
                    id="password"
                    className="input-password"
                    placeholder="Tu contraseña"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errores.password) {
                        setErrores((prev) => ({ ...prev, password: "" }));
                      }
                    }}
                  />
                  <span
                    className="icono-ojo"
                    onClick={() => setMostrarPassword(!mostrarPassword)}
                    role="button"
                    tabIndex={0}
                    aria-label="Mostrar u ocultar contraseña"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setMostrarPassword(!mostrarPassword);
                      }
                    }}
                  >
                    {mostrarPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="22"
                        height="22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="22"
                        height="22"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </span>
                </div>
                {errores.password && (
                  <div className="invalid-feedback d-block text-start">
                    {errores.password}
                  </div>
                )}
              </div>

              {/* Checkbox */}
              <div className="mb-4 form-check d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  className="form-check-input mt-0"
                  id="mantenerSesion"
                  checked={mantenerSesion}
                  onChange={(e) => setMantenerSesion(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="mantenerSesion">
                  Mantener la sesión iniciada
                </label>
              </div>

              {/* Botón principal */}
              <div className="mb-4">
                <button type="submit" className="btn btn-secundario btn-iniciar">
                Iniciar sesión
                </button>
              </div>

              {/* Separador y soporte */}
              <hr className="my-4" />
              <p className="text-muted mb-0 sesion-soporte">
                ¿Problemas para entrar?{" "}
                <a
                  href="#soporte"
                  className="text-decoration-none sesion-enlace-soporte"
                >
                  Escríbenos
                </a>{" "}
                y te ayudamos.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;