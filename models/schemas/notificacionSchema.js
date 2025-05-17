import { Notificacion } from "../entities/notificaciones/notificacion.js";
import { Usuario } from "../entities/usuario.js";

import mongoose, { mongo, Mongoose, now } from "mongoose";

const notificacionSchema = new mongoose.Schema(
    {
        mensaje: {
            type: String,
            required: true,
            trim: true
        },
        usuario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: Usuario,
            required: true
        },
        fechaAlta: {
            type: Date,
            default: now,
            required: true
        },
        leida: {
            type: Boolean,
            default: false
        },
        fechaLeida: {
            type: Date,
            required: false
        }       

    },
    {
        timestamps: true,
        collection: 'notificaciones'
    }
)

notificacionSchema.loadClass(Notificacion)
export const NotificacionModel = mongoose.model('Notificacion',notificacionSchema)