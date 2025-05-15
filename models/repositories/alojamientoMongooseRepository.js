import { alojamientoModel } from "../schemas/alojamientoSchema.js";

export class AlojamientoMongooseRepository {
  constructor() {
    this.model = alojamientoModel;
  }

  async findAll(filtros = {}, pageNum = 0, limit = 20) {
    const query = {}; // El query es para transformar los filtros en valores "legibles" (planos) para mongoose
    const offset = (pageNum - 1) * limit;

    if (filtros.pais) { // ToDo: delegar todo en una clase filtro/builder
      query["direccion.ciudad.pais.nombre"] = filtros.pais;
    }

    if (filtros.ciudad) {
      query["direccion.ciudad.nombre"] = filtros.ciudad;
    }
    if (filtros.calle && !filtros.altura) {
      query["direccion.calle"] = filtros.calle;
    }

    if (filtros.altura && filtros.calle) {
      query["direccion.calle"] = filtros.calle;
      query["direccion.altura"] = filtros.altura;
    }

    if (filtros.precio_lt || filtros.precio_gt) {
      query.precioPorNoche = {};
      if (filtros.precio_lt) {
        query.precioPorNoche.$lt = Number(filtros.precio_lt);
      }
      if (filtros.precio_gt) {
        query.precioPorNoche.$gt = Number(filtros.precio_gt);
      }
    }

    if (filtros.cantHuespedes) {
      query.cantHuespedes = Number(filtros.cantHuespedes);
    }

    if (filtros.caracteristicas) {
      query.caracteristicas = filtros.caracteristicas;
    }

    if (filtros.latitud && filtros.longitud) {
      query["direccion.latitud"] = filtros.latitud;
      query["direccion.longitud"] = filtros.longitud;
    }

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
