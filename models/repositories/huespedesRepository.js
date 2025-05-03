import path from "node:path"
import fs from "node:fs/promises"
import { Usuario } from "../entities/usuario.js"
import { RangoNoDisponibleError } from "../../exceptions/rangoNoDisponible.js" // TODO: Crear archivo
import { CantidadHuespedesInvalidaError } from "../../exceptions/cantidadHuespedesInvalida.js" // TODO: Crear archivo
import { AlojamientoNoEncontradoError } from "../../exceptions/alojamientoNoEncontrado.js" // TODO: Crear archivo

export class HuespedesRepository {
  static huespedesPath = path.join("data", "huespedes.json")

  async findAll() {
    const data = await fs.readFile(HuespedesRepository.alojamientosPath)
    const dataObjects = JSON.parse(data)
    const huespedes = mapToHuesped(dataObjects) // TODO: Implementar funcion
    return huespedes
  }

  async findById(id) {
    const huespedes = await this.findAll()
    const huesped = huespedes.find(h => h.id === id)
    //if (!huesped) { throw new HuespedNoEncontradoError(id) }
    return huesped
  }
}