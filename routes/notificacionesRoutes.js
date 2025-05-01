import { NotificacionController } from "../controllers/notificacionController.js";
import express from 'express'

export default function notificacionesRoutes(app,getController) {
  app.get("/notificaciones/no-leidas/:usuario",(req,res) =>{
    const { userId } = req.params;
    getController(NotificacionController).findUnreadByUser(userId,res)
  }
 )  
}


