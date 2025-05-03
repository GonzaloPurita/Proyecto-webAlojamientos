import dotenv from "dotenv";
dotenv.config(); 

import express from "express"
import { Server } from "./server.js";


import { HealthController } from "./controllers/healthController.js";
import { NotificacionController} from "./controllers/notificacionController.js"

import { NotificacionRepository } from "./models/repositories/notificacionesRepository.js"

import {NotificacionService} from "./services/notificacionService.js"

import routes from "./routes/routes.js"


const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

const healthController = new HealthController();


//notificaciones
const notificacionRepository = new NotificacionRepository();
const notificacionService = new NotificacionService(notificacionRepository);
const notificaionController = new NotificacionController(notificacionService);


// Registro del controlador en el servidor
server.setController(HealthController, healthController);
server.setController(NotificacionController, notificaionController)

// Configuración de rutas y lanzamiento
routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();