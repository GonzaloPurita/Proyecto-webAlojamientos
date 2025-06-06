import "./MyNotificationsPannel.css"
import MyNotificationCard from "../myNotificationsCard/MyNotificationsCard";

function MyNotificationPannel(){
    return(
        <div className="notifications-layout">
            <aside className="sidebar">
                    <div className="icon">📩</div>
                    <div className="icon">✅</div>
                    <div className="icon">🔕</div>
            </aside>

            <div className="pannel-container">
                <div className="search">
                    <input type="text" placeholder="Buscar..." />
                </div>
                <div className="notifications-list">
                    <MyNotificationCard/>
                    <MyNotificationCard/>
                    <MyNotificationCard/>
                    <MyNotificationCard/>
                    <MyNotificationCard/>
                </div>                
            </div>
        </div>
    );
}

export default MyNotificationPannel