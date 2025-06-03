import { usuarioModel } from "../schemas/usuarioSchema.js"

export class UsuarioRepository {
    constructor() {
        this.model = usuarioModel
    }

    async findById(id) {
        return await this.model.findById(id)
    }

    async save(usuario) {
        const query = usuario.id ? {_id: usuario.id} : {_id: new this.model()._id}
        return await this.model.findOneAndUpdate(
            query, // Trae el id nuevo o a buscar
            usuario,
            {
                new: true, // Hace que devuelva el objeto actualizado o nuevo
                runValidators: true, // Hace que corra las validaciones del Schema
                upsert: true // UPdate + inSERT => Actualiza si existe, crea si no existe
            }
        )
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