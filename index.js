import dotenv from "dotenv";
dotenv.config(); 

import express from "express"
import { Server } from "./server.js";


import { HealthController } from "./controllers/healthController.js";
import { NotificacionController} from "./controllers/notificacionController.js"
import { UsuarioController } from "./controllers/usuarioController.js";

import { NotificacionRepository } from "./models/repositories/notificacionesRepository.js"
import { UsuarioRepository } from "./models/repositories/usuarioRepository.js";

import {NotificacionService} from "./services/notificacionService.js"
import { UsuarioService } from "./services/usuarioService.js";

import {MongoDBClient} from "./config/database.js"
import routes from "./routes/routes.js"

import mongoose from "mongoose"
import { FactoryNotificacionService } from "./services/factoryNotificacionService.js";


const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

MongoDBClient.connect();

const healthController = new HealthController();


//notificaciones
const notificacionRepository = new NotificacionRepository();
const notificacionService = new NotificacionService(notificacionRepository);
const notificaionController = new NotificacionController(notificacionService);
const factoryNotificacionService = new FactoryNotificacionService(notificacionService)


//usuarios
const usuarioRepository = new UsuarioRepository()
const usuarioService = new UsuarioService(usuarioRepository)
const usuarioController = new UsuarioController(usuarioService)

// Registro del controlador en el servidor
server.setController(HealthController, healthController)
server.setController(NotificacionController, notificaionController)
server.setController(UsuarioController,usuarioController)
server.setController(FactoryNotificacionService,factoryNotificacionService)

// Configuración de rutas y lanzamiento
routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();