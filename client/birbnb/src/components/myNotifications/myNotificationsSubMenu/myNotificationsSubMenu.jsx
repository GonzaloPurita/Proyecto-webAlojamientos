import "./MyNotificationsSubMenu.css";
import { useEffect, useState, useContext, useRef } from "react";
import { getNotifications } from "../../../services/notificationService";
import { AuthContext } from "../../../context/authContext/AuthContext";
import MyNotificationCard from "../myNotificationsCard/MyNotificationsCard";

function MyNotificationsSubMenu({ onClose }) {
  const [notifications, setNotifications] = useState([]);
  const [isClosing, setIsClosing] = useState(false);
  const { user } = useContext(AuthContext);
  const sidebarRef = useRef();

  useEffect(() => {
    if (!user) return;

    const fetch = async () => {
      try {
        const res = await getNotifications(user.id, 1, 5 );
        setNotifications(res.notificaciones);
      } catch (err) {
        console.error("Error al cargar notificaciones", err);
      }
    };

    fetch();
  }, [user]);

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
      <div
        className={`notifications-sidebar ${isClosing ? "closing" : ""}`}
        ref={sidebarRef}
      >
        <div className="sidebar-header">
          <h3>Notificaciones</h3>
          <button className="close-btn" onClick={handleClose}>×</button>
        </div>
        <div className="sidebar-content">
          {notifications.length === 0 ? (
            <p>No hay notificaciones nuevas</p>
          ) : (
            notifications.map((noti) => (
                <MyNotificationCard key={noti.id} notification={noti} />
                ))
          )}
        </div>
        <a className="ver-todas" href="/notifications">Ver todas</a>
      </div>
    </div>
  );
}

export default MyNotificationsSubMenu;
