import path from "node:path"
import fs from "node:fs/promises"
import { mapToDTO } from "../../funcionesMAP.js"
import { mapToReserva } from "../../funcionesMAP.js"

export class ReservasRepository {
    constructor(huespedesRepository, alojamientosRepository) {
        this.huespedesRepository = huespedesRepository
        this.alojamientosRepository = alojamientosRepository
      }

    static reservasPath = path.join("data", "reservas.json")    // TODO: Tal vez estaria bueno tener temporalmente un archivo en memoria con las reservas, al igual q con los alojamientos, etc
                                                                  // O simplemente una lista en repository (temporal)
    
    async findAll() {
        const data = await fs.readFile(ReservasRepository.reservasPath, "utf-8")  // leo los json del archivo
        if (!data.trim()) {
            // Si el archivo está vacío, retorna un array vacío
            return [];
        }
        const dataReservas = JSON.parse(data)  // a objetos js pelados
        //const reservas = await mapToReserva(dataReservas, this.huespedesRepository, this.alojamientosRepository)  // los parseo a objetos de la clase reserva
        const reservas = await Promise.all(
            mapToReserva(dataReservas, this.huespedesRepository, this.alojamientosRepository)
        );
        return reservas
    }

    async countAll() {
        const reservas = await this.findAll()
        return reservas.length
    }

    async findByPage(pageNum, limitNum) {
        const reservas = await this.findAll()  
        const offset = (pageNum - 1) * limitNum
        
        return reservas.slice(offset, offset + limitNum) 
    }

    async save(reserva) {  // le llega la reserva ya parseada a la clase reserva
        const reservas = await this.findAll()
        //reserva.id = reservas.length + 1
        reservas.push(reserva)
        const reservasDTO = mapToDTO(reservas)  // los paso a json para guardarlos en el archivo
        await fs.writeFile(ReservasRepository.reservasPath, JSON.stringify(reservasDTO))
        return reserva  // devuelvo la reserva ya guardada, con el id asignado
    }

    
}