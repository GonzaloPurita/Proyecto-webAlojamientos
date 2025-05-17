import { Usuario } from "../models/entities/usuario.js"

export class FactoryNotificacionService{
    constructor(notificacionService){
        this.notificacionService = notificacionService 
    }

    async create(notificacion){
        const notif = { mensaje: notificacion.mensaje, usuario: notificacion.usuario }

        const resultado = await this.notificacionService.create(notif)

        return resultado
    }
}