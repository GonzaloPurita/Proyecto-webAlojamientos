import { NotificacionController } from "../controllers/notificacionController.js";
import express from 'express'

const PATH_NOTIFICACION = "/notificaciones"

export default function notificacionesRoutes(getController) {
    const router = express.Router()

    router.get("/notificaciones", (req,res) => { 
        getController(NotificacionController).findAll(req,res);
    } )

    router.get("/usuario/:userId/notificaciones", (req,res) => {
        getController(NotificacionController).findByUser(req,res)
    })
    
    router.get("/usuario/:userId/no-leidas",(req,res) =>{
        getController(NotificacionController).findUnreadByUser(req,res)
    }
    )
    
    router.get("/usuario/:userId/leidas",(req,res) =>{
        getController(NotificacionController).findReadByUser(req,res)
    }
    )

    router.get("/usuario/:userId/unread-count",(req,res) =>{
        getController(NotificacionController).hasUnRead(req,res)
    }
    )

   router.put("/notificaciones/:id",(req,res) => {
        getController(NotificacionController).update(req,res)
     }
    )

    router.patch("/notificaciones/:id", (req,res) => {
        getController(NotificacionController).markAsRead(req,res)
    })

    return router
}


