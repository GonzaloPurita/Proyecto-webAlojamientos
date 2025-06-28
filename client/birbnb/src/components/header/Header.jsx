import "./Header.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { hasUnreadNoti } from "../../services/notificationService";

function Header() {
  const [userEmail, setUserEmail] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [hasUnread,setHasUnread] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    let timeoutId;

    const logoutDueToExpiration = () => {
      localStorage.removeItem("token");
      setUserEmail(null);
      alert("Tu sesión ha expirado. Por favor, inicia sesión nuevamente.");
      window.location.href = "/auth/login"; 
    };

    const checkUnReadNotifications = async (userId) => {
      try{
        const data = await hasUnreadNoti(userId);
        console.log("Esto es el data", data)
        setHasUnread(data.hasUnreadNotifications)
      }
      catch(err){
        console.log(err)
      }
    }

    try {
      const decoded = jwtDecode(token);
      const expirationTime = decoded.exp * 1000; 
      const currentTime = Date.now();

      if (expirationTime <= currentTime) {
        logoutDueToExpiration();
        return;
      }

      setUserEmail(decoded.email || decoded.user || "Usuario");
      checkUnReadNotifications(decoded.id);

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
    setShowMenu(false);
    window.location.reload();
  };

  return (
    <div className="header-container">
      <img className="logo" src="/LOGO.svg" alt="Logo de birbnb" />
      <nav>
        <ul className="header-list">
          <li className="header-list-element">
            <Link to="/">Publicar Alojamiento</Link>
          </li>
          <li className="header-list-element">
            <Link to="/">Ayuda</Link>
          </li>
          <li className="header-list-element">
            <Link to="/bookings">Mis reservas</Link>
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
                Hola, {userEmail} ▼
              </span>

              {showMenu && (
                <div className="dropdown-menu">
                  <button onClick={handleLogout}>Cerrar sesión</button>
                </div>
              )}
            </li>
          )}

          {userEmail && (
            <li className="header-list-element">
              <Link to="/notifications">
                <div style={{ position: "relative", display: "inline-block" }}>
                  <i className="bx bx-bell" style={{ fontSize: "24px" }}></i>
                  {hasUnread && <span className="notification-badge"></span>}
                </div>                
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Header;