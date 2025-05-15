import { TipodeUsuario } from "../entities/enums/tipoDeUsuario.js"
import { Usuario } from "../entities/usuario.js"
import mongoose from "mongoose"

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        trim: true,
        required: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, '¡Email inválido!']
    },
    tipo: {
        type: String,
        enum: Object.values(TipodeUsuario),
        required: true
    }
},
    {
        timestamps: true,
        collection: 'usuarios'
    })

usuarioSchema.loadClass(Usuario)

export const usuarioModel = mongoose.model('usuario', usuarioSchema)