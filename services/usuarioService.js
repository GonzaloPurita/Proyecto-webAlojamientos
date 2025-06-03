import { Usuario } from "../models/entities/usuario.js"
import mongoose from "mongoose"

export class UsuarioService {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository
    }

    async findById(id) {
        if(!mongoose.isValidObjectId(id)) {
            throw new CastError(`¡El ID: ${id} no es válido!`)
        }
        const usuario = await this.usuarioRepository.findById(id)
        return usuario ? this.toDTO(usuario) : null
    }

    async create(usuario) {
        const {nombre, email, tipo} = usuario
        const usuarioNuevo = new Usuario(nombre, email, tipo)
        const usuarioGuardado = await this.usuarioRepository.save(usuarioNuevo)
        return this.toDTO(usuarioGuardado)
    }

    toDTO(usuario) { 
        const usuarioDto = {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email
        }
        return usuarioDto
    }
}


