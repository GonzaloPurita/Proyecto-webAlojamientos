import { alojamientoModel } from "../schemas/alojamientoSchema.js";
import QueryFilterFactory from "../utils/queryParamsFactory.js"
import {RangoFechas} from "../entities/rangoFechas.js"

export class AlojamientoMongooseRepository {
  constructor() {
    this.model = alojamientoModel;
  }

async findAll(filtros = {}, pageNum = 0, limit = 20) {
    const etapas = new QueryFilterFactory(filtros).crear(); // se crean los etapas para filtrar

    const offset = (pageNum - 1) * limit;

    //se agrega la paginacion
    etapas.push({ $skip: offset });
    etapas.push({ $limit: limit });

    const alojamientos = await this.model.aggregate(etapas); //aggregate agarra un array de etapas y realiza la operacion de cada una

    return alojamientos;
}

  async findById(id) {
    const alojamiento = await this.model.findById(id).populate("reservas").populate("anfitrion");
    return alojamiento
  }

  async save(alojamiento) {
    const query = alojamiento.id ? { _id: alojamiento.id } : { _id: new this.model()._id }; // SI trae un id, es update, sino es crear
    return await this.model.findOneAndUpdate(
        query, // Trae el id nuevo o a buscar
        alojamiento,
        {
          new: true, // Hace que devuelva el objeto actualizado o nuevo
          runValidators: true, // Hace que corra las validaciones del Schema
          upsert: true, // UPdate + inSERT => Actualiza si existe, crea si no existe
        }
      )
      .populate("reservas").populate("anfitrion");
  }

  async countAll() {
    return await this.model.countDocuments();
  }
}
