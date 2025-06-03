import path from "node:path"
import fs from "node:fs/promises"
import { CambioEstadoReservaModel } from "../schemas/cambioEstadoReservaSchema.js"

export class CambioEstadoReservaRepository {
  constructor() {
    this.model = CambioEstadoReservaModel;
  }

  async findByIdReserva(idReserva) {
    const cambiosDeEstado = await this.model.find({ reserva: idReserva });
    return cambiosDeEstado;
  }

  async save(cambioEstado) { 
    const nuevoCambioEstado = new this.model(cambioEstado);
    const cambioEstadoGuardado = await nuevoCambioEstado.save();
    //return cambioEstadoGuardado.populate("reserva").populate("usuario");
    return this.model.findById(cambioEstadoGuardado._id).populate("reserva").populate("usuario");   
  }
}