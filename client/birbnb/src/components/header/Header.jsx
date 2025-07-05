import "./Header.css";
import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/authContext/AuthContext.jsx";
import { NotificationContext } from "../../context/contextNotifications/NotificationContext.jsx";
import MyNotificationsSubMenu from "../myNotifications/myNotificationsSubMenu/myNotificationsSubMenu.jsx";
import { getByEmail } from "../../services/userServices.js";

function Header() {
  const [showMenu, setShowMenu] = useState(false);
  const [showNotiSidebar, setShowNotiSidebar] = useState(false);
  const { user, logout } = useContext(AuthContext);
    const { hasUnread } = useContext(NotificationContext);

  const handleLogout = () => {
    logout(); 
    setShowMenu(false);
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
            <Link to="/myReservations">Mis reservas</Link>
          </li>

          {!user ? (
            <li className="header-list-element">
              <Link to="/auth/login">Iniciar Sesión</Link>
            </li>
          ) : (
            <li className="header-list-element user-dropdown">
              <a
                onClick={() => setShowMenu(!showMenu)}
                className="user-email"
                style={{ cursor: "pointer" }}
              >
                {user.email}
              </a>

              {showMenu && (
                <div className="dropdown-menu">
                  <button onClick={handleLogout}>Cerrar sesión</button>
                </div>
              )}
            </li>
          )}

          
          {user && (
           <li className="header-list-element">
              <div className="notification-button" onClick={() => setShowNotiSidebar(true)}>
                <div className="bell-icon-wrapper">
                  <i className="bx bx-bell" />
                  {hasUnread && <span className="notification-badge"></span>}
                </div>
              </div>

              {showNotiSidebar && (
                <MyNotificationsSubMenu onClose={() => setShowNotiSidebar(false)} />
              )}
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Header;