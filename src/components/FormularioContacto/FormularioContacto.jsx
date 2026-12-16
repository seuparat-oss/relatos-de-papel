import { useState } from "react";
import BookCover from "../BookCover/BookCover";

function FormularioContacto() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [acepto, setAcepto] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim() || !mensaje.trim() || !acepto) return;

    setEnviado(true);
    setNombre("");
    setEmail("");
    setMensaje("");
    setAcepto(false);
  };

  return (
    <div className="card shadow-sm">
      <div className="row g-0 min-vh-100">
        <div className="col-lg-3">
          <BookCover
            className="portada-bosque"
            book={{
              title: "El río que no dormía",
              genre: "NOVELA",
            }}
          />
        </div>
        <div className="col-lg-3">
          <BookCover
            className="portada-mostaza"
            book={{
              title: "El río que no dormía",
              genre: "NOVELA",
            }}
          />
        </div>
        <div className="col-lg-3">col-4</div>
        <div className="col-lg-3">col-4</div>
      </div>

      <div className="card-body">
        <h2 className="card-title h4 mb-4">Contáctanos</h2>

        {enviado && (
          <div className="alert alert-success" role="status">
            ¡Gracias por escribirnos! Hemos recibido tu mensaje y te responderemos pronto.
          </div>
        )}

        <form onSubmit={manejarEnvio}>
          {/* Campo Nombre */}
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label">
              <span className="titulo-seccion d-block">Nombre completo</span>
              <span className="subtitulo-seccion d-block">Subtitulo</span>
            </label>
            <input
              type="text"
              className="form-control input-papel"
              id="nombre"
              placeholder="Juan Pérez"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                if (enviado) setEnviado(false);
              }}
              required
            />
          </div>

          {/* Campo Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Correo electrónico
            </label>
            <input
              type="email"
              className="form-control input-papel"
              id="email"
              placeholder="juan@ejemplo.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (enviado) setEnviado(false);
              }}
              required
            />
            <div className="form-text">
              Nunca compartiremos tu correo con nadie.
            </div>
          </div>

          {/* Campo Mensaje */}
          <div className="mb-3">
            <label htmlFor="mensaje" className="form-label">
              Mensaje
            </label>
            <textarea
              className="form-control input-papel"
              id="mensaje"
              rows="4"
              placeholder="Escribe tu mensaje aquí..."
              value={mensaje}
              onChange={(e) => {
                setMensaje(e.target.value);
                if (enviado) setEnviado(false);
              }}
              required
            />
          </div>

          {/* Checkbox */}
          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="acepto"
              checked={acepto}
              onChange={(e) => setAcepto(e.target.checked)}
              required
            />
            <label className="form-check-label" htmlFor="acepto">
              Acepto la política de privacidad
            </label>
          </div>

          {/* Botón Enviar */}
          <button type="submit" className="btn btn-secundario w-100">
            Enviar mensaje
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormularioContacto;