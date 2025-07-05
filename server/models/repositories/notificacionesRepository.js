import fs from "node:fs"
import path from "node:path"
import { Notificacion } from "../entities/notificaciones/notificacion.js"
import { Usuario } from "../entities/usuario.js"
import { TipoDeUsuario } from "../entities/enums/tipoDeUsuario.js"
import { NotificacionModel } from "../schemas/notificacionSchema.js"
import mongoose from "mongoose"

export class NotificacionRepository {

    constructor(){
        this.model = NotificacionModel;
    }

    async findAll(){
        return this.model.find().populate('usuario')
    }

    async count(criterio) {
        const notificaciones = await this.model.find(criterio)
        return notificaciones.length
    }

    async findAllByPage(pageNum,limitNum){
        const notificaciones = await this.findAll()

        const offset = (pageNum - 1) * limitNum

        return notificaciones.slice(offset,offset + limitNum)
    }

    async findAllByUser(userId,page,limit){
        const skip = variableSkip(page,limit)
        const data = await this.model.find({usuario: userId}).sort({ createdAt: -1 }).skip(skip).limit(limit)
        return data
    }

    
    async findUnreadByUser(userId,page,limit) {
        const skip = variableSkip(page,limit)
        const data = await this.model.find({usuario: userId , leida: false}).sort({ createdAt: -1 }).skip(skip).limit(limit)
        return data            
    }

    async findReadByUser(userId,page,limit){
        const skip = variableSkip(page,limit)
        const data = await this.model.find({usuario: userId, leida: true}).sort({ createdAt: -1 }).skip(skip).limit(limit)
        return data        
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

    async countAll(query){
        return this.model.countDocuments(query)
    }
   
    
}

function variableSkip(page,limit){
    return (page-1) * limit
}


