import { NotificacionController } from "../controllers/notificacionController.js";
import express from 'express'

const PATH_NOTIFICACION = "/notificaciones"

export default function notificacionesRoutes(getController) {
    const router = express.Router()

    router.get("/notificaciones/:userId", (req,res) => { // --> modifica para que la ruta se solo para un usuario
        getController(NotificacionController).findAll(req,res);
    } )
    
    router.get("/notificaciones/no-leidas/:userId",(req,res) =>{
        getController(NotificacionController).findUnreadByUser(req,res)
    }
    )
    
    router.get("/notificaciones/leidas/:userId",(req,res) =>{
        const { userId } = req.params
        getController(NotificacionController).findReadByUser(req,res)
    }
    )

    //TODO: endpoint marcar notificacion como leida
    router.put("/notificaciones/:id/leida",(req,res) => {
        getController(NotificacionController).markAsRead(req,res)
     }
    )

    //TODO: endpoint para crear una notificacion
    router.post("/notificaciones",(req,res) => {
        getController(NotificacionController).create(req,res)
    })

    return router
}


