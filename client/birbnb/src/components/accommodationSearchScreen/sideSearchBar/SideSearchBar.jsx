import "./SideSearchBar.css";

function SideSearchBar({ isOpen, onClose }) {
  return (
    <div className={`side-search-bar ${isOpen ? "open" : ""}`}>
      <button className="close-button" onClick={onClose}>X</button>
      {/* todo (van los 3 componentes de la busqueda y el boton buscar) */}
      <div className="content">
        Barra de búsqueda
      </div>
    </div>
  );
}

export default SideSearchBar;