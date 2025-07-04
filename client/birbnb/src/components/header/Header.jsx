import "./Header.css";
import { Link } from "react-router-dom";
import { useEffect, useState, createContext, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import { useFiltrosContext } from "../../store/FiltrosContext.jsx";
import { useMisReservasContext } from "../../store/MisReservasContext.jsx";

function Header() {
  const [userEmail, setUserEmail] = useState(null);
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState(null);
  const [userType, setUserType] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const { resetearFiltros } = useFiltrosContext();
  const { setearUsuario } = useMisReservasContext();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    let timeoutId;

    const logoutDueToExpiration = () => {
      localStorage.removeItem("token");
      setUserEmail(null);
      setUserName(null);
      setUserType(null);
      setUserId(null);
      setearUsuario({})
      alert("Tu sesión ha expirado. Por favor, inicia sesión nuevamente.");
      window.location.href = "/auth/login"; 
    };

    try {
      const decoded = jwtDecode(token);
      
      const expirationTime = decoded.exp * 1000; 
      const currentTime = Date.now();

      if (expirationTime <= currentTime) {
        logoutDueToExpiration();
        return;
      }

      setUserEmail(decoded.email || decoded.user || "Usuario");
      setUserId(decoded.id || "Usuario");
      setUserName(decoded.nombre || decoded.name || "Usuario");
      setUserType(decoded.tipo || decoded.userType || null);
      setearUsuario({
        email: decoded.email || decoded.user || "Usuario",
        id: decoded.id || "Usuario",
        nombre: decoded.nombre || decoded.name || "Usuario",
        tipo: decoded.tipo || decoded.userType || null
      })

      const timeLeft = expirationTime - currentTime;

      timeoutId = setTimeout(() => {
        logoutDueToExpiration();
      }, timeLeft);
    } catch (err) {
      console.error("Token inválido", err);
      logoutDueToExpiration();
    }

    return () => clearTimeout(timeoutId);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUserEmail(null);
    setUserId(null);
    setUserName(null);
    setUserType(null);
    setShowMenu(false);
    setearUsuario({})
    window.location.reload();
  };

  const handleLogoClick = () => {
    resetearFiltros();
  };

  return (
    <div className="header-container">
      <Link to="/" className="logo-link" onClick={handleLogoClick}>
        <img className="logo" src="/LOGO.svg" alt="Logo de birbnb" />
      </Link>
      <nav>
        <ul className="header-list">
          <li className="header-list-element">
            <Link to="/seasonalOffers">Ofertas</Link>
          </li>
          <li className="header-list-element">
            <a href="#footer">Ayuda</a>
          </li>
          <li className="header-list-element">
            <Link to="/myReservations">Mis reservas</Link>
          </li>

          {!userEmail ? (
            <li className="header-list-element">
              <Link to="/auth/login">Iniciar Sesión</Link>
            </li>
          ) : (
            <li className="header-list-element user-dropdown">
              <span
                onClick={() => setShowMenu(!showMenu)}
                className="user-email"
                style={{ cursor: "pointer" }}
              >
                Hola, {userName} ▼
              </span>

              {showMenu && (
                <div className="dropdown-menu">
                  {userType === "anfitrion" && (
                    <Link to="/myAccommodations" onClick={() => setShowMenu(false)}>
                      Alojamientos
                    </Link>
                  )}
                  <button onClick={handleLogout}>Cerrar sesión</button>
                </div>
              )}
            </li>
          )}

          {userEmail && (
            <li className="header-list-element">
              <Link to="/notifications">
                <i className="bx bx-bell"></i>
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
    
  );
}

export default Header;