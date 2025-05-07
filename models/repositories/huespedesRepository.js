import path from "node:path"
import fs from "node:fs/promises"
import { Usuario } from "../entities/usuario.js"
// import { RangoNoDisponibleError } from "../../exceptions/rangoNoDisponible.js" // TODO: Crear archivo
// import { CantidadHuespedesInvalidaError } from "../../exceptions/cantidadHuespedesInvalida.js" // TODO: Crear archivo
// import { AlojamientoNoEncontradoError } from "../../exceptions/alojamientoNoEncontrado.js" // TODO: Crear archivo

export class HuespedesRepository {
  static huespedesPath = path.join("data", "huesped.json")

  async findAll() {
    const data = await fs.readFile(HuespedesRepository.huespedesPath)
    const dataObjects = JSON.parse(data)
    const huespedes = mapToUsuario(dataObjects) // TODO: Implementar funcion
    return huespedes
  }

  async findById(id) {
    const huespedes = await this.findAll()
    const huesped = huespedes.find(h => h.id === id)
    //if (!huesped) { throw new HuespedNoEncontradoError(id) }
    return huesped
  }
}

function mapToUsuario(dataObjects) {
  return dataObjects.map(toUsuario)
}

function toUsuario(data) {
  const huesped = new Usuario(data.nombre, data.email, data.tipo)
  huesped.id = data.id
  return huesped
}