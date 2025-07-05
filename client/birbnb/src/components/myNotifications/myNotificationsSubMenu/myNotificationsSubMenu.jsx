import "./MyNotificationsSubMenu.css";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import MyNotificationList from "./notificationsList/MyNotificationsList";

function MyNotificationsSubMenu({ onClose }) {
  const [isClosing, setIsClosing] = useState(false);
  const sidebarRef = useRef();

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="notifications-overlay">
      <div className="notifications-wrapper">
        <div
          className={`notifications-sidebar ${isClosing ? "closing" : ""}`}
          ref={sidebarRef}
        >
          <div className="sidebar-header">
            <button className="close-btn" onClick={handleClose}>
              X
            </button>
            <div className="title-with-link">
              <h3>Notificaciones</h3>
            </div>
          </div>

          <div className="separator"></div>

          <MyNotificationList />
          <Link to="/notifications" className="ver-todas">
            Ver todas
         </Link>
         
        </div>
        
      </div>
    </div>
  );
}

export default MyNotificationsSubMenu;




