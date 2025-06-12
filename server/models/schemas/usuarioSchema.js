import { TipoDeUsuario } from "../entities/enums/tipoDeUsuario.js"
import { Usuario } from "../entities/usuario.js"
import mongoose from "mongoose"
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true,
        minlength: 2
    },
    email: {
        type: String,
        trim: true,
        required: true,
        match: [REGEX_EMAIL, '¡Email inválido!']
    },
    tipo: {
        type: String,
        enum: Object.values(TipoDeUsuario),
        required: true
    }
},
{
    timestamp: true,
    collection: 'usuarios'
});

usuarioSchema.loadClass(Usuario)

export const usuarioModel = mongoose.model('Usuario', usuarioSchema)