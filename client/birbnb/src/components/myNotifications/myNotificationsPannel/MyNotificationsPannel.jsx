import "./MyNotificationsPannel.css"
import MyNotificationCard from "../myNotificationsCard/MyNotificationsCard";
import { getNotifications, getRead, getUnRead, hasUnread,markAsRead } from "../../../services/notificationService";
import { FaEnvelope, FaCheckCircle, FaBellSlash } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";
import { use, useEffect, useState } from "react";
import LoadingWrapper from "../../loadingWrapper/LoadingWrapper.jsx"

import NotificationDetail from "../myNotificationDetail/MyNotificationDetail";

function MyNotificationPannel() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [selectedNotification, setSelectedNotification] = useState(null); 

  const token = localStorage.getItem('token');
  const decoded = jwtDecode(token);
  const userId = decoded.id;

  const handleSelectNotification = async (noti) => {
    setSelectedNotification(noti);
    if (!noti.leida) {
    try {
      await markAsRead(noti.id);       
      setNotifications((prev) =>
        prev.map((n) => (n.id === noti.id ? { ...n, leida: true } : n))
      );
    } catch (err) {
      console.error("Error al marcar como leída", err);
    }
  }
};


  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      let res;
      try {
        if (filter === "all") res = await getNotifications(userId, page, 6);
        else if (filter === "read") res = await getRead(userId, page, 6);
        else if (filter === "unread") res = await getUnRead(userId, page, 6);

        setNotifications(res.notificaciones);
        setHasMore(page < res.totalPages);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, [userId, page, filter]);

  return (
    <div className="notifications-layout">
      
      <aside className="sidebar">
        <button className="icon" onClick={() => { setFilter("all"); setPage(1); }}><FaEnvelope size={20}></FaEnvelope></button>
        <button className="icon" onClick={() => { setFilter("read"); setPage(1); }}><FaCheckCircle size={20}></FaCheckCircle></button>
        <button className="icon" onClick={() => { setFilter("unread"); setPage(1); }}><FaBellSlash size={20}></FaBellSlash></button>
      </aside>

      <div className="pannel-container">
        <div className="search">
          <input type="text" placeholder="Buscar..." />
        </div>

        {selectedNotification ? (
          <NotificationDetail
            notification={selectedNotification}
            onBack={() => setSelectedNotification(null)}
          />
        ) : notifications.length > 0 ? (
          <div className="notifications-list">
            {notifications.map((n) => (
              <div key={n.id} onClick={() => handleSelectNotification(n)}>
                <MyNotificationCard notification={n} />
              </div>
            ))}
            <div className="pagination-controls">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1 || loading}
              >
                Anterior
              </button>
              <span>Página {page}</span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!hasMore || loading}
              >
                Siguiente
              </button>
            </div>
          </div>
        ) : (
          <p style={{ textAlign: 'center', marginTop: '2rem' }}>
            No tenés notificaciones.
          </p>
        )}

        {loading && <LoadingWrapper mensaje="Cargando notificaciones..." />}
      </div>
    </div>
  );
}


export default MyNotificationPannel