import "./MyNotificationsPannel.css"
import MyNotificationCard from "../myNotificationsCard/MyNotificationsCard";
import { getNotifications, getRead, getUnRead, hasUnread } from "../../../services/notificationService";
import { jwtDecode } from "jwt-decode";
import { use, useEffect, useState } from "react";

function MyNotificationPannel(){

    const [notifications,setNotifications] = useState([])
    const [page,setPage] = useState(1)
    const [hasMore, setHasMore] = useState(true)
    const [loading, setLoading] = useState(false)
    const [filter,setFilter] =useState("all")

    const token = localStorage.getItem('token');
    const decoded = jwtDecode(token);
    const userId = decoded.id;

    useEffect(()=>{
        const fetchNotifications = async () => {
            setLoading(true)
            let res  
            try{
                if(filter==="all"){ res = await getNotifications(userId, page, 6)}
                else if(filter==="read"){ res = await getRead(userId, page, 6); console.log("esto pasa al tocar el boton",res)}
                else if(filter==="unread"){ res = await getUnRead(userId,page,6); console.log("esto pasa al tocar el boton",res)}
                
                setNotifications(res.notificaciones)
                setHasMore(page < res.totalPages)
            }
            catch(err){
                console.log(err)
            }
            finally {
                setLoading(false);
            }
        }
         fetchNotifications();
    },[userId, page, filter])

        return (
        <div className="notifications-layout">
            <aside className="sidebar">
                <button className="icon" onClick={()=>{setFilter("all");setPage(1);}}>📩</button>       
                <button className="icon" onClick={()=>{setFilter("read"); setPage(1)}}>✅</button>      {/*TODO: Resolver problema de hardcodeo */}
                <button className="icon" onClick={()=>{ setFilter("unread");setPage(1)}}>🔕</button>
            </aside>

            <div className="pannel-container">
                <div className="search">
                    <input type="text" placeholder="Buscar..." />
                </div>

            {notifications.length > 0 ? (
            <div className="notifications-list">
                {notifications.map((n) => (
                    <MyNotificationCard key={n.id} notification={n} />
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

                

                {loading && <p style={{ textAlign: 'center' }}>Cargando...</p>}
            </div>
        </div>
    );

}

export default MyNotificationPannel