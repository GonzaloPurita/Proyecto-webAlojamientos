import "./MyNotifications.css"
import MyNotificationPannel from "./myNotificationsPannel/MyNotificationsPannel";

function MyNotifications(){
    return(
        <div>
            <div className="title">
                <h2>My Notifications</h2>
            </div>
            <hr />
            <div className="notification-pannel">
                <MyNotificationPannel/>
            </div>
        </div>
    );
}

export default MyNotifications