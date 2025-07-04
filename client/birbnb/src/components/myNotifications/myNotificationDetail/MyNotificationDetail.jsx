import "./MyNotificationDetail.css";

function NotificationDetail({ notification, onBack }) {
  return (
    <div className="notification-detail">
      <button className="back-btn" onClick={onBack}>← Volver</button>
      <h2>Detalle de la Notificación</h2>
      <p><strong>Mensaje:</strong> {notification.mensaje}</p>
      <p><strong>Fecha:</strong> {new Date(notification.fecha).toLocaleString("es-AR")}</p>
      <p><strong>Estado:</strong> {notification.leida ? "Leída" : "No leída"}</p>
    </div>
  );
}

export default NotificationDetail;
