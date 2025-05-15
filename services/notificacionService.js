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

    async create(notificacion){
        const {mensaje, usuario} = notificacion
        const nuevaNotificacion = new Notificacion(mensaje,usuario)
        const notificacionCreada = await this.notificacionRepository.save(nuevaNotificacion)
        return this.toDTO(notificacionCreada);
    }

    async update(id,notificacion){
        notificacion.id = id;
        const notificacionActualizada = await this.notificacionRepository.save(notificacion)
        return this.toDTO(notificacionActualizada)
    }

    async markAsRead(id){
        const respuesta = await this.notificacionRepository.markAsRead(id)
        return respuesta
    }

    toDTO(notificacion){
        return {
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            leida: notificacion.leida
        }
    }
}

   



    //FUNCTIONS To Data Transfer Objects

    function ntoDTO(notificacion){
        return {
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            isRead: notificacion.isRead,
            UserId: notificacion.usuario.UserId
            //TODO: verificar como devolver el usuario. devolver usuario completo, solo nombre, o algo mas?
        }
    }

   function nmapTODTO(notificaciones){
     return notificaciones.map(notificacion => this.toDTO(notificacion))
   }
    


export default NotificacionService