import "./SideSearchBar.css";
import { FaAngleLeft  } from "react-icons/fa"
import SideFilteredSearch from "./SideFilteredSearch.jsx";

function SideSearchBar({ isOpen, onClose }) {
  return (
    <div className={`side-search-bar ${isOpen ? "open" : ""}`}>
      <button className="close-button" onClick={onClose}>
        <FaAngleLeft />
      </button>
      <div className="content">
        <SideFilteredSearch/>
      </div>
    </div>
  );
}

export default SideSearchBar;