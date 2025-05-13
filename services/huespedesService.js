import { Usuario } from "../models/entities/usuario.js"


export class HuespedesService {
    constructor(huespedesRepository) {
        this.huespedesRepository = huespedesRepository
    }

    async create(nombre, email, tipo) {  // ya vienen como objetos js

        const nuevoHuesped = new Usuario(nombre, email, tipo)
        await this.huespedesRepository.save(nuevoHuesped)
        return toDTO(nuevoHuesped)
    }
}

function toDTO(huesped) {
    return {
        nombre: huesped.nombre,
        email: huesped.email,
        tipo: huesped.tipo
    }
}