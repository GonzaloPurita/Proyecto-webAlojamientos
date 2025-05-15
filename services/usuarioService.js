import { Usuario } from "../models/entities/usuario.js"

export class UsuarioService {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository
    }

    async findAll(){
        const usuarios = await this.usuarioRepository.findAll()
        return usuarios.map(usuario => this.toDTO(usuario))
    }

    async findById(id) {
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
        return {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email
        }
    }
}