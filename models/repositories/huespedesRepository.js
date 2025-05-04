import path from "node:path"
import fs from "node:fs/promises"
// import { RangoNoDisponibleError } from "../../exceptions/rangoNoDisponible.js" // TODO: Crear archivo
// import { CantidadHuespedesInvalidaError } from "../../exceptions/cantidadHuespedesInvalida.js" // TODO: Crear archivo
// import { AlojamientoNoEncontradoError } from "../../exceptions/alojamientoNoEncontrado.js" // TODO: Crear archivo

export class HuespedesRepository {
  static huespedesPath = path.join("data", "huesped.json")

  async findAll() {
    const data = await fs.readFile(HuespedesRepository.alojamientosPath)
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
  const pais = new Pais(data.direccion.ciudad.pais.nombre)
  const ciudad = new Ciudad(data.direccion.ciudad.nombre, pais)
  const direccion = new Direccion(data.direccion.calle, Number(data.direccion.altura), ciudad) // ToDo: Hay un temita con la altura, ni aun haciendo parseInt se pasa a Number, y tira error
  const anfitrion = new Usuario(data.anifitrion.nombre, data.anifitrion.email, TipoDeUsuario.ANFITRION)
  const alojamiento = new Alojamiento(anfitrion, data.nombre, direccion)
  alojamiento.id = data.id
  return alojamiento
}