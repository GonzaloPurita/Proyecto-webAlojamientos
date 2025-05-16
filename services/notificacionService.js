import {Notificacion} from "../models/entities/notificaciones/notificacion.js"
import { Usuario } from "../models/entities/usuario.js";
import mongoose from "mongoose";

export class NotificacionService {

    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository
    }

    async findAll(reqQuery){
        const { page, limit} = reqQuery
        
        const pageNum = Math.max(Number(page), 1)
        const limitNum = Math.min(Math.max(Number(limit),1),100)

        let data = await this.notificacionRepository.findAllByPage(pageNum,limitNum,criterios)

        const total = await this.notificacionRepository.count()
        const total_pages = Math.ceil(total/limitNum)

        const notificaciones = this.mapTODTO(data)

        return {
            page: pageNum,
            per_page: limitNum,
            total: total,
            total_pages: total_pages,
            data: data
        }
    }

    async findAllByUser(userId,pageNum,limit) {
        const notificacionesDeUsuario = await this.notificacionRepository.findAllByUser(userId,pageNum,limit)
        return this.mapTODTO(notificacionesDeUsuario)
    }

    async findUnreadByUser(userId,pageNum,limit) {
        const notificacionesSinLeer = await this.notificacionRepository.findUnreadByUser(userId,pageNum,limit)
        return this.mapTODTO(notificacionesSinLeer)
        
    }   

    async findReadByUser(userId,pageNum,limit){
        const notificacionesLeidas = await this.notificacionRepository.findReadByUser(userId,pageNum,limit)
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
        const notificacionLeida = await this.notificacionRepository.markAsRead(id)
        return this.toDTO(notificacionLeida)
    }

   toDTO(notificacion){
        return {
            mensaje: notificacion.mensaje,
            leida: notificacion.leida
        }
    }

    mapTODTO(notificaciones){
        return notificaciones.map(notificacion => this.toDTO(notificacion))
    }
}

export default NotificacionService