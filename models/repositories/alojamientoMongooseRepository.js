import { alojamientoModel } from "../schemas/alojamientoSchema.js"

export class AlojamientoMongooseRepository {

  constructor() {
    this.model = alojamientoModel;
  }

  async findAll(filtros = {}) {
    const query = {} // El query es para transformar los filtros en valores "legibles" para mongoose  

    if (filtros.pais) {
      query.pais = filtros.pais
    }

    if (filtros.ciudad) {
      query.ciudad = filtros.ciudad
    }

    if (filtros.calle && !filtros.altura) {
      query.calle = filtros.calle
    }

    if (filtros.altura && filtros.calle) {
      query.calle = filtros.calle
      query.altura = filtros.altura
    }

    if (filtros.precio_lt || filtros.precio_gt) {
      query.precio = {}
      if(filtros.precio_lt)
        query.precio.$lt = Number(filtros.precio_lt)
      if(filtros.precio_gt)
        query.precio.$gt = Number(filtros.precio_gt)
    }

    if (filtros.cantHuespedes) {
      query.cantHuespedes = Number(filtros.cantHuespedes)
    }

    if (filtros.caracteristicas) {
      query.caracteristicas = filtros.caracteristicas
    }

    if (filtros.latitud && filtros.longitud) {
      filtros.latitud = Number(filtros.latitud)
      filtros.longitud = Number(filtros.longitud)
    }

    return await this.model.find(query).populate('reserva')
  }

  async findByPage(pageNum, limitNum) {
    const alojamientos = await this.findAll() // ToDo: ver como pasar los filtros
    const offset = (pageNum - 1) * limitNum
    return alojamientos.slice(offset, offset + limitNum)
  }

  async findById(id) {
    return await this.model.findById(id).populate('reserva')
  }

  async save(alojamiento) {
    const query = alojamiento.id ? { _id: alojamiento.id } : { _id: new this.model()._id } // SI trae un id, es update, sino es crear
    return await this.model.findOneAndUpdate(
      query, // Trae el id nuevo o a buscar
      alojamiento,
      {
        new: true, // Hace que devuelva el objeto actualizado o nuevo
        runValidators: true, // Hace que corra las validaciones del Schema
        upsert: true // UPdate + inSERT => Actualiza si existe, crea si no existe
      }
    ).populate('reserva')
}

  async countAll() {
    return await this.model.countDocuments()
  }
}