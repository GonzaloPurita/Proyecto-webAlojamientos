import { NotificacionController } from "../controllers/notificacionController.js";
import express from 'express'

const PATH_NOTIFICACION = "/notificaciones"

export default function notificacionesRoutes(getController) {
    const router = express.Router()

    router.get("/notificaciones", (req,res) => {
        getController(NotificacionController).findAll(req,res);
    } )
    
    router.get("/notificaciones/no-leidas/:userId",(req,res) =>{
        //const { userId } = req.params.userId
        getController(NotificacionController).findUnreadByUser(req,res)
    }
    )
    
    router.get("/notificaciones/leidas/:userId",(req,res) =>{
        const { userId } = req.params
        getController(NotificacionController).findReadByUser(req,res)
    }
    )

    //TODO: endpoint marcar notificacion como leida

    return router
}


