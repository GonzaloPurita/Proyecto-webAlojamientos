import mongoose from "mongoose"

// Coneccion a la base de datos
export class MongoDBClient {

    static async connectToDB() {
        try {
            const uri = process.env.MONGODB_URI
            const nombreDB = process.env.DB_NAME
            const conexion = await mongoose.connect(`${uri}/${nombreDB}`)
            console.log(`¡MongoDB is connected: ${conexion.connection.host}!`)
        } catch(error) {
            console.error(`Error al conectarse a la base de datos: ${error.message}`)
            process.exit(1)
        }
    }
    
}
