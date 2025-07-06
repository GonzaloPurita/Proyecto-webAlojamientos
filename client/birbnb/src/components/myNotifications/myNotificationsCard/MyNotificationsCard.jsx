import "./MyNotificationCard.css"
function MyNotificationCard({ notification, variant }) {
  const message = notification.mensaje;
  const date = notification.fecha;
  const isNew = notification.leida;

  const formattedDate = new Date(date).toLocaleString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  
  const cardClass = `notification-card ${variant === 'sidebar' ? 'sidebar' : ''}`;

  return (
    <div className={cardClass} id="cardClass">
      <div className="stripe"></div>
      <div className="card-content">
        <div className="card-header">
          <div className="avatar-wrapper">
            <img src="LOGO.svg" alt="logo" className="avatar" />
          </div>
          <div>
            <strong>Birbnb</strong>
          </div>
        </div>
        <div className="card-footer">
          <span>{formattedDate}</span>
          {!isNew && (
            <div className="new-wrapper">
              <span className="dot"></span>
              <span className="new">NEW</span>
            </div>
          )}
        </div>
      </div>
          <p>{message}</p>
    </div>
  );
}

export default MyNotificationCard