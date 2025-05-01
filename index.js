import dotenv from "dotenv";
dotenv.config(); 

import express from "express"
import { Server } from "./server.js";

// Importamos los Controllers
import { AlojamientoController } from "./controllers/alojamientoController.js";
import { HealthController } from "./controllers/healthController.js";

// Importamos los Repositories
import { AlojamientoRepository } from "./models/repositories/alojamientoRepository.js"

// Importamos los Services
import { AlojamientoService } from "./services/alojamientoService.js"

// Importamos las rutas
import routes from "./routes/routes.js";

// Inicializacion
const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

// Capas de Alojamiento
const alojamientoRepository = new AlojamientoRepository()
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