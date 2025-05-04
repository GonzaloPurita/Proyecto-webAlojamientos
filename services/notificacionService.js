import {Notificacion} from "../models/entities/notificaciones/notificacion.js"
import { Usuario } from "../models/entities/usuario.js";

export class NotificacionService {

    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository
    }

    async findAll(req,res){
        return await this.notificacionRepository.findAll()
    }

    async findUnreadByUser(userId) {
        const notificacionesSinLeer = await this.notificacionRepository.findUnreadByUser(userId)
        return notificacionesSinLeer.map(notificacion => this.toDTO(notificacion))
        
    }   

    async findReadByUser(userId){
        const notificacionesLeidas = await this.notificacionRepository.findReadByUser(userId)
        return notificacionesLeidas.map(notificacion => this.toDTO(notificacion))
    }

    toDTO(notificacion){
        return {
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            isRead: notificacion.isRead,
            UserId: notificacion.UserId
        }

    }

    mapToNotificaciones(dataObjects){
        return dataObjects.map(this.mapToNotificacion)
    }
    
    mapToNotificacion(notif) {
        const usuario = new Usuario(notif.usuario.nombre, notif.usuario.email,TipodeUsuario.HUESPED,notif.usuario.UserId)
        return new Notificacion(
            Number(notif.id),
            notif.mensaje,
            usuario,
            notif.isRead
        );
    }

    

    
}

export default NotificacionService