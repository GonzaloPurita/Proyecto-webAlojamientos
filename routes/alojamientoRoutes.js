import { AlojamientoController } from "../controllers/alojamientoController.js";
import express from 'express'

const PATH_ALOJAMIENTO = "/alojamientos"

export default function alojamientoRoutes(getController) {
    const router = express.Router() // El express.Router permite que se encapsulen las rutas por módulo, facilitando la extensibilidad y legibilidad

    /* Una particularidad del router es que se basa en el patter matching para ver por qué ruta entrar */
    router.get(PATH_ALOJAMIENTO, (req, res) => {
        getController(AlojamientoController).findAll(req, res)
    })

    router.get(PATH_ALOJAMIENTO + "/:id", (req, res) => {
        getController(AlojamientoController).findById(req, res)
    }) 

    router.post(PATH_ALOJAMIENTO, (req, res) => {
        getController(AlojamientoController).create(req, res)
    })

    return router // Devolvemos el router debido a que ya guarda todas las rutas y debido a que app.use necesita un Router como parametro
}