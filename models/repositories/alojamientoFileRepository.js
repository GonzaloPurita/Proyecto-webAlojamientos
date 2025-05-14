import path from "node:path";
import fs from "node:fs/promises";
import { Alojamiento } from "../entities/alojamientos/alojamiento.js";
import { Usuario } from "../entities/usuario.js";
import { Direccion } from "../entities/lugares/direccion.js";
import { TipoDeUsuario } from "../entities/enums/tipoDeUsuario.js";
import { Pais } from "../entities/lugares/pais.js";
import { Ciudad } from "../entities/lugares/ciudad.js";

export class AlojamientoFileRepository {
  static alojamientosPath = path.join("data", "alojamientos.json");

  async findAll(filtros) {
    const data = await fs.readFile(AlojamientoRepository.alojamientosPath)
    const dataObjects = JSON.parse(data)
    const alojamientos = mapToAlojamientos(dataObjects)
    return alojamientos
  }

//const alojamientosFiltrados = await this.obtenerAlojamientosFiltrados(numeroPaginas, numeroLimiteDePags, parametrosCriterios)

 async obtenerAlojamientosFiltrados(numeroPaginas, numeroLimiteDePags, parametrosCriterios) {
        let alojamientos = await this.findByPage(numeroPaginas, numeroLimiteDePags)
        const criteriosDeBusqueda = FactoryCriterios.crearCriterios(parametrosCriterios)
        let filtroDeAlojamiento = new FiltroAlojamientos()
        filtroDeAlojamiento.agregarTodoCriterio(criteriosDeBusqueda)
        return filtroDeAlojamiento.aplicarCriterios(alojamientos)
  }

  async findByPage(pageNum, limitNum) {
    const alojamientos = await this.findAll()
    const offset = (pageNum - 1) * limitNum
    return alojamientos.slice(offset, offset + limitNum)
  }

  async findById(id) {
    const alojamientos = await this.findAll()
    const producto = alojamientos.find(alojamiento => alojamiento.id === id)
    return producto
  }

  async save(alojamiento) {
    const alojamientos = await this.findAll()
    alojamiento.id = alojamientos.length + 1
    alojamientos.push(alojamiento)
    await fs.writeFile(AlojamientoRepository.alojamientosPath, JSON.stringify(alojamientos)) // Por que juampi usa mapDTO? Si stringify ya lo hace
    return alojamiento
  }

  async countAll() {
    const alojamientos = await this.findAll()
    return alojamientos.length
  }
}

function mapToAlojamientos(dataObjects) {
  return dataObjects.map(mapToAlojamiento)
}

function mapToAlojamiento(data) {
  const pais = new Pais(data.direccion.ciudad.pais.nombre)
  const ciudad = new Ciudad(data.direccion.ciudad.nombre, pais)
  const direccion = new Direccion(data.direccion.calle, Number(data.direccion.altura), ciudad) // ToDo: Hay un temita con la altura, ni aun haciendo parseInt se pasa a Number, y tira error
  const anfitrion = new Usuario(data.anifitrion.nombre, data.anifitrion.email, TipoDeUsuario.ANFITRION)
  return new Alojamiento(anfitrion, data.nombre, direccion)
}
