import { usuarioModel } from "../schemas/usuarioSchema.js"

export class UsuarioRepository {
    constructor() {
        this.model = usuarioModel
    }

    async findById(id) {
        return await this.model.findById(id)
    }

    async findByEmail(email) {
        return await this.model.findOne({ email: email }).select('+password');
    }

    async save(usuario) {
        const query = usuario.id ? { _id: usuario.id } : { _id: new this.model()._id };

        const data = {
            nombre: usuario.nombre,
            email: usuario.email,
            tipo: usuario.tipo,
            password: usuario.password //TODO: Asegurarse que venga hasheada desde el service
        };

        return await this.model.findOneAndUpdate(
            query,
            data,
            {
                new: true,
                runValidators: true,
                upsert: true
            }
        );
    }

    async updateUserType(userId, newType) {
        return await this.model.findByIdAndUpdate(
            userId,
            { tipo: newType },
            {
                new: true,
                runValidators: true
            }
        );
    }

}

function mapToUsuario(dataObjects) {
  return dataObjects.map(toUsuario)
}

function toUsuario(data) {
  const huesped = new Usuario(data.nombre, data.email, data.tipo)
  huesped.id = data.id
  huesped.password = data.password;
  return huesped
}