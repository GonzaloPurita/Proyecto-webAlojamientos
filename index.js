import dotenv from "dotenv";

import { ReservasRepository } from "./models/repositories/reservasRepository.js";
import { CambioEstadoReservaRepository} from "./models/repositories/cambioEstadoReservaRepository.js";
import { ReservaService } from "./services/reservasService.js";
import { ReservasController } from "./controllers/reservasController.js";
import { AlojamientoRepository } from "./models/repositories/alojamientosRepository.js";
import { HuespedesRepository } from "./models/repositories/huespedesRepository.js";
import { HuespedesService } from "./services/huespedesService.js";
import { HuespedesController } from "./controllers/huespedesController.js";
import routes from "./routes/routes.js";
import { MongoDBClient } from "./config/database.js";

dotenv.config(); 

import express from "express"
import { Server } from "./server/server.js";

// Importamos los Controllers
import { AlojamientoController } from "./controllers/alojamientoController.js";
import { HealthController } from "./controllers/healthController.js";
import { UsuarioController } from "./controllers/usuarioController.js";

// Importamos los Repositories
import { AlojamientoMongooseRepository } from "./models/repositories/alojamientoMongooseRepository.js"
import { UsuarioRepository } from "./models/repositories/usuarioRepository.js";

// Importamos los Services
import { AlojamientoService } from "./services/alojamientoService.js"
import { UsuarioService } from "./services/usuarioService.js";

// Importamos las rutas
import routes from "./routes/routes.js";

// Importamos Mongoose para conectar la base de datos
import { MongoDBClient } from "./config/database.js";


// Inicializacion
const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

// Base de datos
MongoDBClient.connectToDB()


// Capas de Usuario
const usuarioRepository = new UsuarioRepository()
const usuarioService = new UsuarioService(usuarioRepository)
const usuarioController = new UsuarioController(usuarioService)

// Capas de Alojamiento
const alojamientoRepository = new AlojamientoMongooseRepository()
const alojamientoService = new AlojamientoService(alojamientoRepository, usuarioRepository)
const alojamientoController = new AlojamientoController(alojamientoService)

const healthController = new HealthController()

// Registro de controladores para el servidor
server.setController(HealthController, healthController)
server.setController(AlojamientoController, alojamientoController)
server.setController(UsuarioController, usuarioController)

// Configuración de rutas y lanzamiento
routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();