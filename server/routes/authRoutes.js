import { AuthController } from "../controllers/authController.js"
import express from 'express'

export default function authRoutes(getController){
    const router = express.Router()
    router.post("/auth/login", (req,res) => {
        getController(AuthController).login(req,res)
    })


    //TODO: realizar ruta especifica para el register

    return router
}