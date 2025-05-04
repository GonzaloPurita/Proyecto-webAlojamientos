//import fs from "node:fs/promises"
import fs from "node:fs"
import path from "node:path"
import { Notificacion } from "../entities/notificaciones/notificacion.js"
import { Usuario } from "../entities/usuario.js"
import { TipodeUsuario } from "../entities/enums/tipoDeUsuario.js"

export class NotificacionRepository {
    static notificacionPath = path.join("data","alojamientos.json")


    //TODO: el metodo findAll no funciona
    async findAll(){
        const data = await fs.promises.readFile(NotificacionRepository.notificacionPath,"utf-8");
        if(!data.trim()) {
            return [];
        }

        const dataNotificaciones = JSON.parse(data)
        const notificaciones = this.toDTONotificaciones(dataNotificaciones)
        return notificaciones
        
    }

    async findUnreadByUser(userId) {
        const data = JSON.parse(fs.readFileSync(NotificacionRepository.notificacionPath, 'utf-8'))
        return data.filter(data => data.isRead == false && data.usuario.UserId == userId)      
        
    }

    async findReadByUser(userId){
        const data = JSON.parse(fs.readFileSync(NotificacionRepository.notificacionPath, 'utf-8'))
        return data.filter(data => data.isRead == true && data.usuario.UserId == userId)
    }

    // FUNCIONES TDTO de notificaciones

    toDTONotificaciones(notificaciones){
        return notificaciones.map(this.toDTONotificacion)
    }

    toDTONotificacion(notificacion){
        return {
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            UserId: notificacion.UserId,
            isRead: notificacion.isRead
        }
    }
    
}
