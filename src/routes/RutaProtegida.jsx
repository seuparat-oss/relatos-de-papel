import { Navigate, useLocation } from "react-router-dom";
import { useTienda } from "../hooks/useTienda";

function RutaProtegida({ children }) {
  const { usuario } = useTienda();
  const location = useLocation();

  if (!usuario) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return children;
}

export default RutaProtegida;
