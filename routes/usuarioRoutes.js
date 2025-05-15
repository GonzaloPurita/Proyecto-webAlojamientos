import express from 'express'
import { UsuarioController } from '../controllers/usuarioController.js'


const USUARIO_PATH = "/usuarios"

export default function usuarioRoutes(getController) {
    const router = express.Router()

    router.get(USUARIO_PATH,(req,res) => {getController(UsuarioController).findAll(req,res)})
    
    router.get(USUARIO_PATH + "/:id", (req, res) => {
        getController(UsuarioController).findById(req, res)
    }) 

    router.post(USUARIO_PATH, (req, res) => {
        getController(UsuarioController).create(req, res)
    })

    return router
}