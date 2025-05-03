import { Alojamiento } from "../models/entities/alojamiento.js"
import { Usuario } from "../models/entities/usuario.js";

export class NotificacionService {

    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository
    }

    async findUnreadByUser(userId) {
        const rawNotificaciones = await this.notificacionRepository.findUnreadByUser(userId);
        return rawNotificaciones.map(notif => this.toNotificacionInstance(notif));
    }

    async findReadByUser(userId){
        //TODO: hacer logica para encontrar todas las notificaciones leidas de un usuario
    }

    toNotificacionInstance(notif) {
        return new Notificacion(
            notif.id,
            new Usuario(notif.usuario.id, notif.usuario.nombre, notif.usuario.email),
            notif.mensaje,
            notif.fecha,
            notif.isRead
        );
    }

    
}

export default NotificacionService