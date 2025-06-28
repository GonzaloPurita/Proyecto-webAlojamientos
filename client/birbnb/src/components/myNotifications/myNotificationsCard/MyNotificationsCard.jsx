import "./MyNotificationCard.css"
function MyNotificationCard({notification}){

    const message = notification.mensaje
    const date = notification.fecha
    const isNew = notification.leida

    const formattedDate = new Date(date).toLocaleString('es-AR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false 
    });


    return(
    <div className="notification-card">
    <div className="stripe"></div>
    <div className="card-content">
        <div className="card-header">
            <img src="https://via.placeholder.com/40" alt="logo" className="avatar" />
            <div>
                <strong>Birbnb</strong>
                <p>{message}</p>
            </div>
        </div>
        <div className="card-footer">
            <span>{formattedDate}</span>
            {!isNew && <span className="new">NEW</span>}
            {!isNew && <span className="dot">   </span>}
        </div>
    </div>
</div>
    );
}

export default MyNotificationCard