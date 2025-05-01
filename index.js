import dotenv from "dotenv";
dotenv.config(); 

import express from "express"
import { Server } from "./server.js";

// Importamos los Controllers
import { AlojamientoController } from "./controllers/alojamientoController.js";
import { HealthController } from "./controllers/healthController.js";

// Importamos las funciones de routeo
import alojamientoRoutes from "./routes/alojamientoRoutes.js";
import healtCheckRoute from "./routes/healthRoute.js";
import routes from "./routes/routes.js";

// Inicializacion
const app = express()
const port = process.env.PORT || 3000
const server = new Server(app, port)

// Registro de controladores para el servidor
server.setController(HealthController, healtCheckRoute)
server.setController(AlojamientoController, alojamientoRoutes)

// Configuración de rutas y lanzamiento
routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();