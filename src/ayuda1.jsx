// src/App.jsx
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/portadas.css'


import Nav from './components/Nav/Nav.jsx'
import Footer from './components/Footer/Footer.jsx'
import FormularioContacto from './components/FormularioContacto/FormularioContacto.jsx'
import { calcularDescuento } from './utils/calculos.js'

function App() {
  const precioOriginal = 100
  const precioFinal = calcularDescuento(precioOriginal)

  return (
    <>
      <Nav />

      <main className="container my-5">
        {/* Sección Producto */}
        
         
            <div className="card-body text-center">
              <h3 class="titulo-seccion">Cada libro guarda una historia que te esta esperando</h3>
            </div>
          
       

        <section className="mb-5">
          <div className="card shadow-sm" style={{ maxWidth: '400px', margin: '0 auto' }}>
            <div className="card-body text-center">
              <h1 className="card-title h3 mb-3">cada libro</h1>
              <p className="card-text text-muted">Precio original: <del>${precioOriginal}</del></p>
              <p className="card-text text-success fw-bold fs-4">
                Precio con descuento: ${precioFinal}
              </p>
              <button className="btn btn-secundario w-100 mt-2">
                Comprar ahora
              </button>

               <button className="btn btn-tercero w-100 mt-2">
                Comprar ahora
              </button>
            </div>
          </div>
        </section>

        {/* Sección Formulario */}
        <section>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <FormularioContacto />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App