import { alojamientoModel } from "../schemas/alojamientoSchema.js";
import QueryFilterFactory from "../utils/queryParamsFactory.js"

export class AlojamientoMongooseRepository {
  constructor() {
    this.model = alojamientoModel;
  }

  async findAll(filtros = {}, pageNum = 0, limit = 20) {
    const query = new QueryFilterFactory(filtros).crear()// El query es para transformar los filtros en valores "legibles" (planos) para mongoose
    const offset = (pageNum - 1) * limit;

    return await this.model
      .find(query)
      .skip(offset)
      .limit(limit)
      .populate("reservas").populate("anfitrion");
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
