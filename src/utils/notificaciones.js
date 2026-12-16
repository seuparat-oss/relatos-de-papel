import alertify from "alertifyjs";
import "alertifyjs/build/css/alertify.min.css";
import "alertifyjs/build/css/themes/default.min.css";

export function notificarMensaje(tipo, mensaje, ultimoMensajeRef) {
  if (!mensaje) return;

  if (ultimoMensajeRef && ultimoMensajeRef.current === mensaje) {
    return;
  }

  if (ultimoMensajeRef) {
    ultimoMensajeRef.current = mensaje;
  }

  alertify.dismissAll();

  if (tipo === "error") {
    alertify.error(mensaje);
  } else {
    alertify.success(mensaje);
  }

  if (ultimoMensajeRef) {
    setTimeout(() => {
      if (ultimoMensajeRef.current === mensaje) {
        ultimoMensajeRef.current = "";
      }
    }, 1500);
  }
}