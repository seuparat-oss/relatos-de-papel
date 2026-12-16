// src/components/LibroInfo.jsx
function LibroInfo({ titulo, autor, precio }) {
  return (
    <div className="libro-info">
      <h3 className="libro-titulo" title={titulo}>
        {titulo}
      </h3>
      <p className="libro-autor">{autor}</p>
      <p className="libro-precio">{precio}</p>
    </div>
  );
}

export default LibroInfo;