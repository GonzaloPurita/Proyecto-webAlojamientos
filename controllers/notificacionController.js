import { Usuario } from "../models/entities/usuario.js"
import { queryBodyCreate, queryNotificacionPageLimit } from "../validadores/notificacion.zod.js"
import { validarNumeroDePagina } from "../validadores/notificacionValidations.js"
import { ZodError } from "zod"

export class NotificacionController {

    constructor(notificacionService){
        this.notificacionService = notificacionService
    }

    findAll= async (req,res) => {
        try {
            const {pageNum, limit, ...criterios} = queryNotificacionPageLimit.parse(req.query)

            const totalRegistros = await this.notificacionService.countAll(criterios)

            const paginacion = validarNumeroDePagina(pageNum,limit,totalRegistros)

            const notificaciones = await this.notificacionService.findAll(pageNum,limit)
            res.json({paginacion, notificaciones})
        }
        catch (err){
            const mensajes = err.errors.map(e => e.message);
            res.status(500).json({error: "Error interno del servidor", mensajes: mensajes})
        }
    }

    findByUser = async (req,res) => {
        try{
        const { userId } = req.params
        const {pageNum,limit} = queryNotificacionPageLimit.parse(req.query)

        if(!userId){ res.status(400).json({error: "userId requerido"}) }
        
        const criterio = { usuario: userId }

        const totalRegistros = await this.notificacionService.countAll(criterio)

        const paginacion = validarNumeroDePagina(pageNum,limit,totalRegistros)

        const notificacionesUsuariro = await this.notificacionService.findAllByUser(userId,pageNum,limit)

        res.json({paginacion: paginacion, notificaciones: notificacionesUsuariro})

        }
        catch(err){
            const mensajes = err.errors.map(e => e.message);
            res.status(500).json({error: "Error interno del servidor", mensajes: mensajes})
        }
    }

    
    findUnreadByUser = async (req,res) => {
        try {
            const {userId} = req.params
            const {pageNum, limit} = queryNotificacionPageLimit.parse(req.query)
            console.log("usurario recibido:", userId)
            if(!userId){
                return res.status(400).json({error: "ID de usuario requerido"})
            }

            const criterio = {usuario: userId, leida: false}
            
            const totalRegistros = await this.notificacionService.countAll(criterio)

            const paginacion = validarNumeroDePagina(pageNum,limit,totalRegistros)

            const notificaciones = await this.notificacionService.findUnreadByUser(userId,pageNum,limit);

            if(!notificaciones.length){
                return res.status(404).json({message:"Este usuario no tiene notificaciones sin leer"})
            }

            res.json({paginacion,notificaciones})

        } catch(err){
            const mensajes = err.errors.map(e => e.message)
            res.status(500).json({error: "Error interno del servidor", mensajes: mensajes})    
        }
    }

    findReadByUser = async (req,res) => {
        try {
            const { userId } = req.params
            const {pageNum, limit} = queryNotificacionPageLimit.parse(req.query)
            if(!userId){
                return res.status(400).json({erro:"ID de usuario requerido"})
            }

            const criterio = {usuario: userId, leida: true}
            
            const totalRegistros = await this.notificacionService.countAll(criterio)

            const paginacion = validarNumeroDePagina(pageNum,limit,totalRegistros)

            const notificacionesLeidas = await this.notificacionService.findReadByUser(userId,pageNum,limit)
            if(!notificacionesLeidas.length){
                return res.status(404).json({message:"Este usuario no tiene notificaciones leidas"})
            }
            
            res.json({paginacion: paginacion,notificcaciones: notificacionesLeidas})

        } catch(err){
            const mensajes = err.errors.map(e => e.message)
            res.status(500).json({error:"Error interno del servidor", message: mensajes})
        }
    }

    // Descontinuado porque se crean en base a una reserva
    // async create(req,res){
    //     try {
    //         const query = queryBodyCreate.parse(req.body)
    //         const nueva = await this.notificacionService.create(req.body)
    //         res.status(201).json({Estado: "Notificacion creada con exito", notificacion: nueva})
    //     }
    //     catch (err){
    //         const errores = err.errors.map(e => e.message);
    //         res.status(500).json({ error: "Error del servidor", mensaje: errores });
    //     }
    // }

    
    update = async (req,res) => {
        try {
            const { id } = req.paramas.id
            if(!id){
                res.status(400).json({ error: "error, id requerido "})
            }
            const notificacionModificada = await this.notificacionService.update(req.params.id,req.body)
            res.status(200).json({estado: "notificacion modificada con exito", mensaje: notificacionModificada})
        }
        catch (err){
            res.status(500).json({error: "error interno del servidor", mensaje: err.message})
        }
    }

    markAsRead = async (req,res) => {
        try{
            const { id } = req.params

            if(!id){
                res.status(400).json({message: "error, id requerido"})
            }

            const notificacionLeida = await this.notificacionService.markAsRead(id)

            if (!notificacionLeida) {
            return res.status(404).json({ message: "Notificación no encontrada" });
            }

            res.json({mensaje: notificacionLeida})
        }
        catch(err){
            res.status(500).json({error: "error interno del servidor", mensaje: err.message})
        }
    }
     
     
}

export default NotificacionController