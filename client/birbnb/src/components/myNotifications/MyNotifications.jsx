import "./MyNotifications.css"
import MyNotificationPannel from "./myNotificationsPannel/MyNotificationsPannel"
import React, { useEffect, useState, useCallback, useRef } from 'react'
import { getNotifications } from "../../services/notificationService"
import { jwtDecode } from "jwt-decode"



function MyNotifications(){
    return(
        <div className="container">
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