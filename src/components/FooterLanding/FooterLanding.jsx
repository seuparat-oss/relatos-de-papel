import { useState } from "react";
import "./FooterLanding.css";

function FooterLanding() {
  const [correo, setCorreo] = useState("");
  const [suscrito, setSuscrito] = useState(false);

  const manejarSuscripcion = (e) => {
    e.preventDefault();
    if (!correo.trim()) return;
    setSuscrito(true);
    setCorreo("");
  };

  return (
    <footer className="footer-relatos">
      {/* Franja 1: 3 pilares en fondo oscuro */}
      <section className="footer-beneficios" aria-label="Beneficios de compra">
        <div className="container">
          <div className="row g-4 gy-5">
            <div className="col-md-4">
              <div className="beneficio-icono" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  viewBox="0 0 24 24"
                >
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                  <path d="M15 18H9" />
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                  <circle cx="17" cy="18" r="2" />
                  <circle cx="7" cy="18" r="2" />
                </svg>
              </div>
              <h3 className="beneficio-titulo">Envío a domicilio</h3>
              <p className="beneficio-texto mb-0">
                Empacamos cada libro con cuidado y lo enviamos a cualquier ciudad
                del país.
              </p>
            </div>

            <div className="col-md-4">
              <div className="beneficio-icono" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <h3 className="beneficio-titulo">Curaduría humana</h3>
              <p className="beneficio-texto mb-0">
                Nuestros libreros eligen y reseñan cada título. Nada de
                algoritmos fríos.
              </p>
            </div>

            <div className="col-md-4">
              <div className="beneficio-icono" aria-hidden="true">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  viewBox="0 0 24 24"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3 className="beneficio-titulo">Pago seguro</h3>
              <p className="beneficio-texto mb-0">
                Paga con tarjeta, transferencia o contra entrega, como prefieras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Franja 2: Tarjeta de boletín semanal */}
      <section className="footer-newsletter" aria-label="Boletín semanal">
        <div className="container">
          <div className="newsletter-card d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4">
            <div className="newsletter-copy">
              <h2 className="newsletter-titulo">Un relato nuevo cada semana</h2>
              <p className="newsletter-descripcion mb-0">
                Suscríbete y recibe recomendaciones, lanzamientos y descuentos
                exclusivos en tu correo.
              </p>
            </div>

            <form
              className="newsletter-form d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2"
              onSubmit={manejarSuscripcion}
            >
              <input
                type="email"
                className="form-control newsletter-input"
                placeholder="tu@correo.com"
                aria-label="Correo electrónico"
                value={correo}
                onChange={(e) => {
                  setCorreo(e.target.value);
                  if (suscrito) setSuscrito(false);
                }}
                required
              />
              <button type="submit" className="btn-suscribir flex-shrink-0">
                Suscribirme
              </button>
            </form>
          </div>

          {suscrito && (
            <p className="newsletter-confirmacion mt-2 mb-0" role="status">
              ¡Listo! Quedaste inscrito para recibir el relato de la semana.
            </p>
          )}
        </div>
      </section>

      {/* Franja 3: Marca, derechos de autor y enlaces de ayuda */}
      <div className="footer-base">
        <div className="container">
          <div className="footer-base-fila">
            <div className="footer-identidad">
              <span className="footer-marca">Relatos de Papel</span>
              <p className="footer-copy mb-0">
                © 2026 Relatos de Papel. Todos los derechos reservados.
              </p>
            </div>

            <nav className="footer-links" aria-label="Enlaces de ayuda">
              <a href="#ayuda">Ayuda</a>
              <a href="#envios">Envíos y devoluciones</a>
              <a href="#terminos">Términos</a>
              <a href="#contacto">Contacto</a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterLanding;