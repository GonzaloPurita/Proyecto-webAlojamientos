import path from "node:path"
import fs from "node:fs/promises"
import { Alojamiento } from "../entities/alojamiento.js"
// import { RangoNoDisponibleError } from "../../exceptions/rangoNoDisponible.js"; // TODO: Crear archivo error
// import { CantidadHuespedesInvalidaError } from "../../exceptions/cantidadHuespedesInvalida.js"; // TODO: Crear archivo error
// import { AlojamientoNoEncontradoError } from "../../exceptions/alojamientoNoEncontrado.js"; // TODO: Crear archivo error

export class AlojamientosRepository {
  static alojamientosPath = path.join("data", "alojamientos.json"); // TODO: Revisar alojamientos.json?

  async findAll() {
    const data = await fs.readFile(AlojamientosRepository.alojamientosPath);
    const dataObjects = JSON.parse(data);
    const alojamientos = mapToAlojamientos(dataObjects); // TODO: Implementar funcion
    return alojamientos;
  }

  async findById(id) {
    const alojamientos = await this.findAll();
    const alojamiento = alojamientos.find((a) => a.id === id);
    /*if (!alojamiento) {
      throw new AlojamientoNoEncontradoError(id);
    }*/
    return alojamiento;
  }
}

function mapToAlojamientos(dataObjects) {
  return dataObjects.map(mapToAlojamiento);
}

// TODO: Debug, dataObjects = JSON.parse(data) NO SE QUÉ TIENE. MapTo cada uno?
function mapToAlojamiento(dataObject) {
  const {   anfitrion, 
            nombre, 
            descripcion, 
            precioPorNoche, 
            moneda, 
            horarioCheckIn, 
            horarioCheckOut, 
            direccion,
            cantHuespedMax,
            caracteristicas,
            reservas,
            fotos 
        } = dataObject;
  const alojamiento = new Alojamiento(anfitrion, nombre, direccion);
  alojamiento.id = dataObject.id;
  return alojamiento;
}
