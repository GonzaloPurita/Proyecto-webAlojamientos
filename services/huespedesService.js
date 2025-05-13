import { Usuario } from "../models/entities/usuario.js"


export class HuespedesService {
    constructor(huespedesRepository) {
        this.huespedesRepository = huespedesRepository
    }

    async create(nombre, email, tipo) {  // ya vienen como objetos js

        const nuevoHuesped = new Usuario(nombre, email, tipo)
        const huespedGuardado = await this.huespedesRepository.save(nuevoHuesped)
        return toDTO(huespedGuardado)
    }
}

function toDTO(huesped) {
    return {
        id: huesped._id,
        nombre: huesped.nombre,
        email: huesped.email,
        tipo: huesped.tipo
    }
}