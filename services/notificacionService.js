import {Notificacion} from "../models/entities/notificaciones/notificacion.js"
import { Usuario } from "../models/entities/usuario.js";

export class NotificacionService {

    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository
    }

    async findAll(req,res){
        const notificaciones = await this.notificacionRepository.findAll()
        return this.mapTODTO(notificaciones)
    }

    //TODO: chequear paginado 
    async findUnreadByUser(userId) {
        const notificacionesSinLeer = await this.notificacionRepository.findUnreadByUser(userId)
        return this.mapTODTO(notificacionesSinLeer)
        
    }   

    //TODO: chequear paginado
    async findReadByUser(userId){
        const notificacionesLeidas = await this.notificacionRepository.findReadByUser(userId)
        return this.mapTODTO(notificacionesLeidas)
    }

    //FUNCTIONS To Data Transfer Objects

    toDTO(notificacion){
        return {
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            isRead: notificacion.isRead,
            UserId: notificacion.usuario.UserId
            //TODO: verificar si
        }

    }

   mapTODTO(notificaciones){
     return notificaciones.map(notificacion => this.toDTO(notificacion))
   }

    

    
}

export default NotificacionService