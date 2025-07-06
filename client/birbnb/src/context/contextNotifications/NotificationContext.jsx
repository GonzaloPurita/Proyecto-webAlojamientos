import { useContext, useEffect, useState, createContext } from "react";
import { hasUnreadNoti } from "../../services/notificationService";
import { AuthContext } from "../authContext/AuthContext";

export const NotificationContext = createContext();

export const useNotificationContext = () => useContext(NotificationContext);

export function NotificationProvider({ children }) {
  const [hasUnread, setHasUnread] = useState(false);
  const { user } = useContext(AuthContext); 

  useEffect(() => {
    if (!user || !user.id) return;

    const fetchUnread = async () => {
      try {
        const res = await hasUnreadNoti(user.id);
        setHasUnread(res.hasUnreadNotifications);
      } catch (err) {
        console.error("Error al verificar notificaciones no leídas", err);
      }
    };

    fetchUnread();

    const intervalId = setInterval(fetchUnread, 10000); 

    return () => clearInterval(intervalId);
  }, [user]); 

  return (
    <NotificationContext.Provider value={{ hasUnread }}>
      {children}
    </NotificationContext.Provider>
  );
}


