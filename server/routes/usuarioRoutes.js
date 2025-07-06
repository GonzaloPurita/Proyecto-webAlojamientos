import express from 'express'
import { UsuarioController } from "../controllers/usuarioController.js"

const USUARIO_PATH = "/usuarios"

export default function usuarioRoutes(getController) {
    const router = express.Router()

    router.get(USUARIO_PATH + "/:id", (req, res, next) => {
        getController(UsuarioController).findById(req, res, next)
    }) 
    
    router.get(USUARIO_PATH + "/byEmail/:email", (req, res, next) => {
        getController(UsuarioController).findByEmail(req, res, next)
    }) 

    // router.get(USUARIO_PATH, (req, res, next) => {
    //     getController(UsuarioController).findAll(req, res, next)
    // }) 

    router.post(USUARIO_PATH, (req, res, next) => {
        getController(UsuarioController).create(req, res, next)
    })

    router.put(USUARIO_PATH + "/gestionTipo/:tipo", (req, res, next) => {
        getController(UsuarioController).updateUserType(req, res, next)
    })

    return router
}