import { SearchIcon } from "../Icons/Icons";

export default function SearchBox({
  busqueda = "",
  onBuscar,
  placeholder = "Busca un libro por su título",
}) {
  const handleChange = (e) => {
    if (onBuscar) onBuscar(e.target.value);
  };

  return (
    <div className="search-box">
      <span className="search-icon" aria-hidden="true">
        <SearchIcon width={16} height={16} />
      </span>
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={busqueda}
        onChange={handleChange}
      />
    </div>
  );
}