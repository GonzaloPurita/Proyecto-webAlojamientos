import "./Header.css";
import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/authContext/AuthContext";
import { NotificationContext } from "../../context/contextNotifications/NotificationContext";
import MyNotificationsSubMenu from "../myNotifications/myNotificationsSubMenu/MyNotificationsSubMenu";

function Header() {
  const [showMenu, setShowMenu] = useState(false);
  const [showNotiSidebar, setShowNotiSidebar] = useState(false);
  const { user, logout } = useContext(AuthContext);
    const { hasUnread } = useContext(NotificationContext);

  const handleLogout = () => {
    logout(); // esto ya hace todo: limpia token, redirige (si querés) y actualiza estado global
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
            <Link to="/bookings">Mis reservas</Link>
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
                Hola, {user.email} ▼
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