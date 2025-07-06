import "./Header.css";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useAuthContext } from "../../context/authContext/AuthContext.jsx";
import { useNotificationContext } from "../../context/contextNotifications/NotificationContext.jsx";
import MyNotificationsSubMenu from "../myNotifications/myNotificationsSubMenu/myNotificationsSubMenu.jsx";
import Swal from "sweetalert2";

function Header() {
  const { user, logout, changeUserType } = useAuthContext();
  const { hasUnread } = useNotificationContext();
  const [showMenu, setShowMenu] = useState(false);
  const [showNotiSidebar, setShowNotiSidebar] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [esMobile, setEsMobile] = useState(window.innerWidth <= 1100);

  const esMobileRef = useRef(esMobile);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth <= 1100;
      if (isMobile !== esMobileRef.current) {
        esMobileRef.current = isMobile;
        setEsMobile(isMobile);
        setShowMenu(false);
        setShowMobileMenu(false);
        setShowNotiSidebar(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    setShowMenu(false);
  };

  const handleChangeType = async (newType) => {
    try {
      Swal.fire({
        icon: 'success',
        title: `Cambiaste exitosamente a modo ${newType}`,
        text: '¡Tus operaciones se han actualizo!',
        confirmButtonColor: '#003580',
      }).then(async (result) => {
        if (result.isConfirmed) {
          await changeUserType(newType); // del context AuthContext
          setShowMenu(false);
        }
      });
    
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: '¡Error al cambiar tipo de usuario!',
        text: 'Por favor, inténtalo nuevamente',
        confirmButtonColor: '#003580',
      });
    }
  }

  return (
    <div className="header-container">
      <Link to="/" onClick={() => {setShowMobileMenu(false); setShowMenu(false);}}>
        <img className="logo" src="/LOGO.svg" alt="Logo de birbnb" />
      </Link>

      <div className="hamburger" onClick={() => setShowMobileMenu(prev => !prev)}>
        &#9776;
      </div>

      <nav className={`header-nav ${showMobileMenu ? "open" : ""}`}>
        <ul className="header-list">
          {user && user.tipo === 'anfitrion' && (<li className="header-list-element">
            <Link to="/publishAccommodations" onClick={() => {setShowMobileMenu(false); setShowMenu(false);}}>Publicar Alojamientos</Link>
          </li>)}
          <li className="header-list-element">
            <Link to="/help" onClick={() => {setShowMobileMenu(false); setShowMenu(false);}}>Ayuda</Link>
          </li>
          {user && user.tipo === 'anfitrion' && (<li className="header-list-element">
            <Link to="/myAccommodations" onClick={() => {setShowMobileMenu(false); setShowMenu(false);}}>Mis Alojamientos</Link>
          </li>)}
          {user && (<li className="header-list-element">
            <Link to="/myReservations" onClick={() => {setShowMobileMenu(false); setShowMenu(false);}}>Mis reservas</Link>
          </li>)}

          {!user ? (
            <li className="header-list-element">
              <Link to="/auth/login" onClick={() => {setShowMobileMenu(false); setShowMenu(false);}}>Iniciar Sesión</Link>
            </li>
          ) : (
            <li className="header-list-element user-dropdown">
              <span
                onClick={() => {
                  setShowMenu(prev => !prev);
                  setShowNotiSidebar(false);
                  setShowMobileMenu(false);
                }}
                className="user-email"
              >
                {user.nombre}
              </span>

              {showMenu && (
                <div className="dropdown-menu">
                  {user && user.tipo === "anfitrion" && (
                    <li className="dropdown-menu-element">
                      <button onClick={() => handleChangeType("huesped")}>Modo Huesped</button>
                    </li>
                  )}
                  {user && user.tipo === "huesped" && (
                    <li className="dropdown-menu-element">
                      <button onClick={() => handleChangeType("anfitrion")}>Modo Anfitrion</button>
                    </li>
                  )}
                  <button onClick={handleLogout}>Cerrar sesión</button>
                </div>
              )}
            </li>
          )}

          {user && (
            <li className="header-list-element">
              <div
                className="notification-button"
                onClick={() => {
                  setShowNotiSidebar(prev => !prev);
                  setShowMenu(false);
                  setShowMobileMenu(false);
                }}
              >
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
