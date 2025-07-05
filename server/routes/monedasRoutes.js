import { MonedasController } from "../controllers/monedasController.js";
import express from 'express'

export default function monedasRoutes(getController) {
    const router = express.Router()

    router.get("/monedas", (req, res) => {
        getController(MonedasController).findAll(req, res)
    })

    return router
}