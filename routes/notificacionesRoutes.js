import { NotificacionController } from "../controllers/notificacionController.js";
import express from 'express'

export default function notificacionesRoutes(app,getController) {
    app.get("/notificaciones/no-leidas/:userId",(req,res) =>{
        const { userId } = req.params
        getController(NotificacionController).findUnreadByUser(userId,res)
    }
    )
    
    app.get("/notificaciones/leidas/:userId",(req,res) =>{
        const { userId } = req.params
        getController(NotificacionController).findReadByUser(userId,res)
    }
    )

    //TODO: endpoint marcar notificacion como leida

}


