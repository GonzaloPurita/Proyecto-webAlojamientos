import dotenv from "dotenv";
dotenv.config(); 

import express from "express"
import { Server } from "./server.js";
import { HealthController } from "./controllers/healthController.js";

const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

const healthController = new HealthController();

// Registro del controlador en el servidor
server.setController(HealthController, healthController);

// Configuración de rutas y lanzamiento
server.configureRoutes();
server.launch();