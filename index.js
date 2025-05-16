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
import { Server } from "./server.js";

const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

MongoDBClient.connect();

const huespedesRepository = new HuespedesRepository()
const alojamientosRepository = new AlojamientoRepository()
const cambioEstadoReservaRepository = new CambioEstadoReservaRepository()

const reservasRepository = new ReservasRepository()
const reservasService = new ReservaService(reservasRepository, huespedesRepository, alojamientosRepository, cambioEstadoReservaRepository)
const reservasController = new ReservasController(reservasService)

// Registro del controlador en el servidor
//server.setController(HealthController, healthController);
server.setController(ReservasController, reservasController);

const huespedesService = new HuespedesService(huespedesRepository)
const huespedesController = new HuespedesController(huespedesService)

server.setController(HuespedesController, huespedesController);

// Configuración de rutas y lanzamiento
routes.forEach(r => {
    server.addRoute(r)
})
server.configureRoutes();
server.launch();