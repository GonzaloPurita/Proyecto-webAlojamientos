import dotenv from "dotenv";

import { ReservasRepository } from "./models/repositories/reservasRepository.js";
import { ReservaService } from "./services/reservasService.js";
import { ReservasController } from "./controllers/reservasController.js";

dotenv.config(); 

import express from "express"
import { Server } from "./server.js";
import { HealthController } from "./controllers/healthController.js";

const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

const huespedesRepository = new HuespedesRepository()
const alojamientosRepository = new AlojamientosRepository()

const reservasRepository = new ReservaRepository()
const reservasService = new ReservaService(reservasRepository, huespedesRepository, alojamientosRepository)
const reservasController = new ReservasController(reservasService)

// const healthController = new HealthController();

// Registro del controlador en el servidor
// server.setController(HealthController, healthController);
server.setController(ReservasController, reservasController);

// Configuración de rutas y lanzamiento
routes.forEach(route => {server.addRoute(route)})
server.configureRoutes();
server.launch();