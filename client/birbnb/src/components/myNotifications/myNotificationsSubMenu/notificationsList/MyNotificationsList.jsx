import { useEffect, useState, useContext } from "react";
import { getNotifications } from "../../../../services/notificationService";
import { AuthContext } from "../../../../context/authContext/AuthContext";
import MyNotificationCard from "../../myNotificationsCard/MyNotificationsCard";

function MyNotificationList() {
  const [notifications, setNotifications] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (!user) return;

    const fetch = async () => {
      try {
        const res = await getNotifications(user.id, 1, 5);
        setNotifications(res.notificaciones);
      } catch (err) {
        console.error("Error al cargar notificaciones", err);
      }
    };

    fetch();
  }, [user]);

  return (
    <div className="sidebar-content">
      {notifications.length === 0 ? (
        <p>No hay notificaciones nuevas</p>
      ) : (
        notifications.map((noti) => (
          <MyNotificationCard
            key={noti.id}
            notification={noti}
            variant="sidebar"
          />
        ))
      )}
    </div>
  );
}

export default MyNotificationList;