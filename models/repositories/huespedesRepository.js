import path from "node:path"
import fs from "node:fs/promises"
import { Usuario } from "../entities/usuario.js"
import { HuespedModel } from "../schemas/huespedSchema.js";

export class HuespedesRepository {
  constructor() {
    this.model = HuespedModel;
  }

  async findById(id) {
    const huespedEnBD = await this.model.findById(id);
    // const huesped = new Usuario(huespedEnBD.nombre, huespedEnBD.email, huespedEnBD.tipo);
    // huesped.id = huespedEnBD._id;
    return huespedEnBD;
  }

  async save(huesped) {  // le llega la reserva ya parseada a la clase reserva
    if(huesped._id) {
        // PUT
        return this.model.findByIdAndUpdate(huesped._id, huesped, { new: true, runValidators: true });
    }
    else {
        // POST
        const nuevoHuesped = new this.model(huesped);
        const huespedGuardado = await nuevoHuesped.save();
        return huespedGuardado;
    }
}

  // async findAll() {
  //   const data = await fs.readFile(HuespedesRepository.huespedesPath)
  //   const dataObjects = JSON.parse(data)
  //   const huespedes = mapToUsuario(dataObjects) // TODO: Implementar funcion
  //   return huespedes
  // }

  // async findById(id) {
  //   const huespedes = await this.findAll()
  //   const huesped = huespedes.find(h => h.id === id)
  //   //if (!huesped) { throw new HuespedNoEncontradoError(id) }
  //   return huesped
  // }
}

function mapToUsuario(dataObjects) {
  return dataObjects.map(toUsuario)
}

function toUsuario(data) {
  const huesped = new Usuario(data.nombre, data.email, data.tipo)
  huesped.id = data.id
  return huesped
}