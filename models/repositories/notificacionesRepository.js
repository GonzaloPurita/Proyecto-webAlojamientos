//import fs from "node:fs/promises"
import fs from "node:fs"
import path from "node:path"
import { Notificacion } from "../entities/notificaciones/notificacion.js"
import { Usuario } from "../entities/usuario.js"
import { TipodeUsuario } from "../entities/enums/tipoDeUsuario.js"

export class NotificacionRepository {
    static notificacionPath = path.join("data","alojamientos.json")


    
    async findAll(){
        //const data = await fs.promises.readFile(NotificacionRepository.notificacionPath,"utf-8");
        const data =await JSON.parse(fs.readFileSync(NotificacionRepository.notificacionPath,'utf-8'))
        return data
        
    }

    //TODO: hay que hacer un paginado de notificaciones. 
    async findUnreadByUser(userId) {
        //const data = await JSON.parse(fs.readFileSync(NotificacionRepository.notificacionPath, 'utf-8')) --> Reemplazo por findAll
        const data = await this.findAll()
        return data.filter(data => data.isRead == false && data.usuario.UserId == userId)      
        
    }

    //TODO: hay que hacer un paginado de notificaciones. 
    async findReadByUser(userId){
        //const data = await JSON.parse(fs.readFileSync(NotificacionRepository.notificacionPath, 'utf-8')) --> Reemplazo por findAll
        const data = await this.findAll()
        return data.filter(data => data.isRead == true && data.usuario.UserId == userId)
    }

    // FUNCIONES TDTO de notificaciones
    // TODO: verificar si son necesarias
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
