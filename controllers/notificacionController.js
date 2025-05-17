import { Usuario } from "../models/entities/usuario.js"
import { queryNotificacionPageLimit } from "../validadores/notificacion.zod.js"
import { validarNumeroDePagina } from "../validadores/notificacionValidations.js"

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
            res.status(500).json({error: "Error interno del servidor", mensaje: err.message})
        }
    }

    findByUser = async (req,res) => {
        try{
        const { userId } = req.params
        const {pageNum,limit} = req.query

        if(!userId){ res.status(400).json({error: "userId requerido"}) }
        
        const criterio = { usuario: userId }

        const totalRegistros = await this.notificacionService.countAll(criterio)

        const paginacion = validarNumeroDePagina(pageNum,limit,totalRegistros)

        const notificacionesUsuariro = await this.notificacionService.findAllByUser(userId,pageNum,limit)

        res.json({paginacion: paginacion, notificaciones: notificacionesUsuariro})

        }
        catch(err){
            res.status(500).json({error: "error interno del servidor", mensaje: err.message})
        }
    }

    
    findUnreadByUser = async (req,res) => {
        try {
            const {userId} = req.params
            const {pageNum, limit} = req.query
            console.log("usurario recibido:", userId)
            if(!userId){
                return res.status(400).json({error: "ID de usuario requerido"})
            }
            
            //TODO: verificar que el numero de pagina existe

            const notificaciones = await this.notificacionService.findUnreadByUser(userId,pageNum,limit);

            if(!notificaciones.length){
                return res.status(404).json({message:"No hay notificaciones sin leer"})
            }
            res.json(notificaciones)
        } catch(error){
            console.error(error)
            res.status(500).json({error: "Error interno del servidor",
                                  detalle: error.message  
            })
        }
    }

    //TODO: chequear errores y ver si hay que aplicar errores personalizados
    findReadByUser = async (req,res) => {
        try {
            const { userId } = req.params
            const {pageNum, limit} = req.query
            if(!userId){
                return res.status(400).json({erro:"ID de usuario requerido"})
            }

            //TODO: verificar que el numero de pagina existe

            const notificacionesLeidas = await this.notificacionService.findReadByUser(userId,pageNum,limit)
            if(!notificacionesLeidas.length){
                return res.status(404).json({message:"Este usuario no tiene notificaciones leidas"})
            }
            
            res.json(notificacionesLeidas)

        } catch(err){
            res.status(500).json({error:"Error interno del servidor", message: err.message})
        }
    }

    async create(req,res){
        try {
            const nueva = await this.notificacionService.create(req.body)
            res.status(201).json(nueva)
        }
        catch (err){
            res.status(500).json({error: "Error interno del sevidor", message: err.message})
        }
    }

    
    update = async (req,res) => {
        try {
            const notificacionModificada = await this.notificacionService.update(req.params.id,req.body)
            res.status(200).json(notificacionModificada)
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

            res.json(notificacionLeida)
        }
        catch(err){
            res.status(500).json({error: "error interno del servidor", mensaje: err.message})
        }
    }
     
     
}

export default NotificacionController