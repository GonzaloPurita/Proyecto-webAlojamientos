import { MongoClient } from "mongodb";
import { mongoose } from "mongoose";
const uri = "mongodb://localhost:27017/DDS";
const client = new MongoClient(uri);

class Usuario {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
}

const usuarioSchema = new mongoose.Schema({
    nombre: String,
    edad: Number
})

const UsuarioModel = mongoose.model('Usuario', usuarioSchema)

async function buscarUsuarios() {
  try {
    await client.connect();
    const database = client.db("DDS"); // Conexion
    const users = database.collection("Usuarios"); // Referencia a coleccion de users

    usuarioSchema.loadClass(Usuario)

    // Insert Usuario
    const pepe = new UsuarioModel('Pepe', 30);
    await pepe.save();

    const user = await UserModel.findOne({ nombre: 'Lucia'})
    console.log(user)

  } finally {
    await client.close();
  }

}

buscarUsuarios().catch(console.error);
