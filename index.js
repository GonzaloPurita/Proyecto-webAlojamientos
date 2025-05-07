import dotenv from "dotenv";

import { ReservasRepository } from "./models/repositories/reservasRepository.js";
import { ReservaService } from "./services/reservasService.js";
import { ReservasController } from "./controllers/reservasController.js";
import { AlojamientoRepository } from "./models/repositories/alojamientosRepository.js";
import { HuespedesRepository } from "./models/repositories/huespedesRepository.js";

import { HealthController } from "./controllers/healthController.js";
import routes from "./routes/routes.js";

dotenv.config(); 

import express from "express"
import { Server } from "./server.js";

const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

const huespedesRepository = new HuespedesRepository()
const alojamientosRepository = new AlojamientoRepository()

const reservasRepository = new ReservasRepository(huespedesRepository, alojamientosRepository)
const reservasService = new ReservaService(reservasRepository, huespedesRepository, alojamientosRepository)
const reservasController = new ReservasController(reservasService)

const healthController = new HealthController();

// Registro del controlador en el servidor
//server.setController(HealthController, healthController);
server.setController(ReservasController, reservasController);

// Configuración de rutas y lanzamiento
routes.forEach(r => {
    server.addRoute(r)
})
server.configureRoutes();
server.launch();