import dotenv from "dotenv";
dotenv.config(); 

import express from "express"
import { Server } from "./server.js";

// Importamos los Controllers
import { AlojamientoController } from "./controllers/alojamientoController.js";
import { HealthController } from "./controllers/healthController.js";

// Importamos los Repositories
import { AlojamientoMongooseRepository } from "./models/repositories/alojamientoMongooseRepository.js"

// Importamos los Services
import { AlojamientoService } from "./services/alojamientoService.js"

// Importamos las rutas
import routes from "./routes/routes.js";

// Importamos Mongoose para conectar la base de datos
import mongoose from "mongoose"

// Inicializacion
const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

// Coneccion a la base de datos
const uri = process.env.MONGODB_URI
const nombreDB = process.env.DB_NAME

async function connectToDB() {
    await mongoose.connect(`${uri}/${nombreDB}`)
    console.log("¡Conexión exitosa a la Base de Datos!")
}
connectToDB().catch(err => console.log(err))

// Capas de Alojamiento
const alojamientoRepository = new AlojamientoMongooseRepository()
const alojamientoService = new AlojamientoService(alojamientoRepository)
const alojamientoController = new AlojamientoController(alojamientoService)

const healthController = new HealthController()

// Registro de controladores para el servidor
server.setController(HealthController, healthController)
server.setController(AlojamientoController, alojamientoController)

// Configuración de rutas y lanzamiento
routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();