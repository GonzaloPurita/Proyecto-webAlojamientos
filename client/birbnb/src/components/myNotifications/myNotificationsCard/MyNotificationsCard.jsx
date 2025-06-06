import "./MyNotificationCard.css"

function MyNotificationCard(){
    return(
    <div className="notificacion-card">
        <div className="stripe">
            <div className="card-content">
                <div className="card-header">
                    <img src="https://via.placeholder.com/40" alt="logo" className="avatar" />
                </div>
                <div>
                    <strong>Birbnb</strong>
                    <p>confirmacion de Reserva</p>
                </div>
            </div>
            <div className="card-footer">
                <span>4 de junio de 2025</span>
                <span className="new">NEW</span>
                <span className="dot"></span>
            </div>
        </div>

    </div>
    );
}

export default MyNotificationCard