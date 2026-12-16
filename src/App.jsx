import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { TiendaProvider } from "./context/TiendaContext";
import { useTienda } from "./hooks/useTienda";

// Páginas (una por ruta)
import Landing from "./pages/Landing/Landing";
import Login from "./pages/Login/Login";
import Catalogo from "./pages/Catalogo/Catalogo";
import DetalleLibro from "./pages/DetalleLibro/DetalleLibro";
import Checkout from "./pages/Checkout/Checkout";
import Perfil from "./pages/Perfil/Perfil";

// Componentes compartidos
import NavCarrito from "./components/NavCarrito/NavCarrito";
import CarritoDrawer from "./components/Carrito/CarritoDrawer";

import RutaProtegida from "./routes/RutaProtegida";
import { notificarMensaje } from "./utils/notificaciones";
import { useRef } from "react";

function LayoutApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const ultimoMensajeRef = useRef("");

  const {
    usuario,
    setUsuario,
    carrito,
    busqueda,
    setBusqueda,
    carritoAbierto,
    setCarritoAbierto,
    pedidos,
    agregarLibro,
    eliminarItem,
    completarPedido,
    cerrarSesion,
    totalItems,
  } = useTienda();

  const handleProcederCheckout = () => {
    if (carrito.length === 0) {
      if (ultimoMensajeRef.current) {
        ultimoMensajeRef.current = "";
      }

      notificarMensaje(
        "error",
        "Tu carrito está vacío. Agrega un libro antes de continuar.",
        ultimoMensajeRef
      );
      return;
    }

    setCarritoAbierto(false);
    navigate("/checkout");
  };

  const mostrarNavYCarrito =
    location.pathname === "/catalogo" ||
    location.pathname.startsWith("/libro/");

  return (
    <>
      {mostrarNavYCarrito && (
        <NavCarrito
          totalItems={totalItems}
          busqueda={busqueda}
          usuario={usuario}
          onBuscar={setBusqueda}
          onAbrirCarrito={() => setCarritoAbierto(true)}
          onIrPerfil={() => navigate(usuario ? "/perfil" : "/login")}
        />
      )}

      <Routes>
        <Route
          path="/"
          element={<Landing onBuscar={setBusqueda} />}
        />

        <Route
          path="/login"
          element={<Login onLogin={setUsuario} />}
        />

        <Route
          path="/catalogo"
          element={
            <Catalogo
              carrito={carrito}
              busqueda={busqueda}
            />
          }
        />

        <Route
          path="/libro/:id"
          element={
            <DetalleLibro
              carrito={carrito}
              onAgregarLibro={agregarLibro}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <RutaProtegida>
              <Checkout
                usuario={usuario}
                carrito={carrito}
                onCompletarPedido={completarPedido}
              />
            </RutaProtegida>
          }
        />

        <Route
          path="/perfil"
          element={
            <RutaProtegida>
              <Perfil
                usuario={usuario}
                pedidos={pedidos}
                onLogout={cerrarSesion}
              />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {mostrarNavYCarrito && (
        <CarritoDrawer
          abierto={carritoAbierto}
          items={carrito}
          onCerrar={() => setCarritoAbierto(false)}
          onEliminarItem={eliminarItem}
          onProcederCheckout={handleProcederCheckout}
        />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <TiendaProvider>
        <LayoutApp />
      </TiendaProvider>
    </BrowserRouter>
  );
}

export default App;