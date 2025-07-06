import dotenv from "dotenv";

import express from "express"
import { Server } from "./server/server.js";

// Importamos los Controllers
import { AlojamientoController } from "./controllers/alojamientoController.js";
import { HealthController } from "./controllers/healthController.js";
import { UsuarioController } from "./controllers/usuarioController.js";
import { ReservasController } from "./controllers/reservasController.js";
import { NotificacionController} from "./controllers/notificacionController.js"
import { AuthController } from "./controllers/authController.js";
import { CaracteristicasController } from "./controllers/caracteristicasController.js";
import { MonedasController } from "./controllers/monedasController.js";

// Importamos los Repositories
import { CambioEstadoReservaRepository} from "./models/repositories/cambioEstadoReservaRepository.js";
import { AlojamientoMongooseRepository } from "./models/repositories/alojamientoMongooseRepository.js"
import { UsuarioRepository } from "./models/repositories/usuarioRepository.js";
import { NotificacionRepository } from "./models/repositories/notificacionesRepository.js"
import { ReservasRepository } from "./models/repositories/reservasRepository.js";

// Importamos los Services
import { ReservaService } from "./services/reservasService.js";
import {NotificacionService} from "./services/notificacionService.js"
import { AlojamientoService } from "./services/alojamientoService.js"
import { UsuarioService } from "./services/usuarioService.js";

import { errorHandler } from "./middlewares/errorHandler.js";

// Importamos las rutas
import routes from "./routes/routes.js";

// Importamos Mongoose para conectar la base de datos
import {MongoDBClient} from "./config/database.js";

// Importamos CORS
import cors from "cors"

dotenv.config(); 

// Inicializacion
const app = express()

// CORS principal
app.use(cors({
    origin: '*',
    methods: '*',
    allowedHeaders: '*'
}));

const port = process.env.PORT || 3000

const server = new Server(app, port)


// Base de datos
MongoDBClient.connect()

// Capas de Repository
const alojamientoRepository = new AlojamientoMongooseRepository()
const notificacionRepository = new NotificacionRepository();
const reservasRepository = new ReservasRepository()
const cambioEstadoReservaRepository = new CambioEstadoReservaRepository()
const usuarioRepository = new UsuarioRepository()

// Capas de Service
const usuarioService = new UsuarioService(usuarioRepository)
const notificacionService = new NotificacionService(notificacionRepository)
const alojamientoService = new AlojamientoService(alojamientoRepository, usuarioRepository)
const reservasService = new ReservaService({
    reservasRepository: reservasRepository,
    usuarioRepository: usuarioRepository,
    alojamientoRepository: alojamientoRepository,
    cambioEstadoReservaRepository: cambioEstadoReservaRepository,
    alojamientoService: alojamientoService,
    notificacionService: notificacionService
})

// Capas de Controller
const alojamientoController = new AlojamientoController(alojamientoService)
const notificaionController = new NotificacionController(notificacionService);
const reservasController = new ReservasController(reservasService)
const usuarioController = new UsuarioController(usuarioService)
const authController = new AuthController(usuarioService)
const healthController = new HealthController()
const caracteristicasController = new CaracteristicasController()
const monedasController = new MonedasController()

// Registro de controladores para el servidor
server.setController(HealthController, healthController)
server.setController(AlojamientoController, alojamientoController)
server.setController(UsuarioController, usuarioController)
server.setController(ReservasController, reservasController)
server.setController(NotificacionController, notificaionController)
server.setController(AuthController, authController)
server.setController(CaracteristicasController, caracteristicasController)
server.setController(MonedasController, monedasController)


// Configuración de rutas y lanzamiento
routes.forEach(route => server.addRoute(route))
server.configureRoutes();
app.use(errorHandler)
server.launch();