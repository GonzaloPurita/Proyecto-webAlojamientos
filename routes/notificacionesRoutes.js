import { NotificacionController } from "../controllers/notificacionController.js";
import express from 'express'

const PATH_NOTIFICACION = "/notificaciones"

export default function notificacionesRoutes(getController) {
    const router = express.Router()

    router.get("/notificaciones", (req,res) => { 
        getController(NotificacionController).findAll(req,res);
    } )

    router.get("/notificaciones/:userId", (req,res) => {
        getController(NotificacionController).findByUser(req,res)
    })
    
    router.get("/notificaciones/no-leidas/:userId",(req,res) =>{
        getController(NotificacionController).findUnreadByUser(req,res)
    }
    )
    
    router.get("/notificaciones/leidas/:userId",(req,res) =>{
        const { userId } = req.params
        getController(NotificacionController).findReadByUser(req,res)
    }
    )

   router.post("/notificaciones",(req,res) => {
        getController(NotificacionController).create(req,res)
    })

   router.put("/notificaciones/:id/actualizada",(req,res) => {
        getController(NotificacionController).update(req,res)
     }
    )

    router.put("/notificaciones/:id/leida", (req,res) => {
        getController(NotificacionController).markAsRead(req,res)
    })

    return router
}


