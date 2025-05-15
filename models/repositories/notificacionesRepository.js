//import fs from "node:fs/promises"
import fs from "node:fs"
import path from "node:path"
import { Notificacion } from "../entities/notificaciones/notificacion.js"
import { Usuario } from "../entities/usuario.js"
import { TipodeUsuario } from "../entities/enums/tipoDeUsuario.js"
import { NotificacionModel } from "../schemas/notificacionSchema.js"


export class NotificacionRepository {

    constructor(){
        this.model = NotificacionModel;
    }

    static notificacionPath = path.join("data","alojamientos.json")

    async findAll(){
        return this.model.find().populate('usuario')
    }

    async findById(id){
        return this.model.findById(id).populate('usuario')     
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

    async save(notificacion){
        
        return nueva
    }

    async markAsRead(id){
        const data = await this.findById(id)
        data.isRead = true
        //TODO:actualizar base de datos o archivos json
        return "Noticia leida"
    }

    async save(notificacion){
        const query = notificacion.id ? {_id: notificacion.id} : {_id: new this.model()._id}
        return await this.model.findOneAndUpdate(
            query,
            notificacion,
            {new:true,runValidators:true,upsert: true}
        )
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

// FUNCIONES MAP

function mapToNotificaciones(datas){
    return datas.forEach(data => mapToNotificacion(data) );
}

function mapToNotificacion(data){
    const usuario = new Usuario(data.usuario.nombre,data.usuario.email,TipodeUsuario.ANFITRION,data.usuario.UserId)
    const notificacion = new Notificacion(data.id,data.mensaje,usuario,data.isRead)
    return notificacion
}
