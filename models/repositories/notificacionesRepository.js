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

    async findAll(){
        return this.model.find().populate('usuario')
    }

    async count() {
        const notificaciones = await this.model.find()
        return notificaciones.length
    }

    async findByPage(pageNum,limitNum){
        const notificaciones = await this.findAll()

        const offset = (pageNum - 1) * limitNum

        return notificaciones.slice(offset,offset + limitNum)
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
        const query = notificacion.id ? {_id: notificacion.id} : {_id: new this.model()._id}
        return await this.model.findOneAndUpdate(
            query,
            notificacion,
            {new:true,runValidators:true,upsert: true}
        )
    }

    async markAsRead(id){
        const doc = await this.model.findById(id)

        if(!doc){
            throw new Error ("documento no encontrado")
        }

        const notificacion = new Notificacion(doc.mensaje,doc.usuario)
        notificacion.marcarComoLeida()

        doc.leida = notificacion.leida

        await doc.save()

        return notificacion
        
    }
   
    
}


