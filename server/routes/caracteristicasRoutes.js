import { CaracteristicasController } from "../controllers/caracteristicasController.js";
import express from 'express'

export default function caracteristicasRoutes(getController) {
    const router = express.Router()

    router.get("/caracteristicas", (req, res) => {
        getController(CaracteristicasController).findAll(req, res)
    })
    
    return router
}