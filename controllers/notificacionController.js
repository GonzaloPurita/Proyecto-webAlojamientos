export class NotificacionController {

    constructor(notificacionService){
        this.notificacionService = notificacionService
    }

    //Endpoint para obtener la lista de notificaciones sin leer de un usuario
    //TODO: verificar el userId en req.params
     findUnreadByUser = async (req,res) => {
        try {
            const {userId} = req.params.userId;
            console.log("usurario recibido:", userId)
            if(!userId){
                return res.status(400).json({error: "ID de usuario requerido"})
            }

            const notificaciones = await this.notificacionService.findUnreadByUser(userId);

            if(!notificaciones.length){
                return res.status(404).json({message:"No hay notificaciones sin leer"})
            }

            res.jason(notificaciones)
        } catch(error){
            console.error(error)
            res.status(500).json({error: "Error interno del servidor",
                                  detalle: error.message  
            })
        }
    }

    //Endpoint para obtener la lista de notificaciones leídas de un usuario
    findReadByUser = async (req,res) => {
        try {
            const { userId } = req.params
            if(!userId){
                return res.status(400).json({erro:"ID de usuario requerido"})
            }

            const notificacionesLeidas = await this.notificacionService.findReadByUser(userId)
        } catch(err){
            res.status(500).json({error:"Error interno del servidor"})
        }
    }

    //TODO: Endpoint para marcar una notificación como leída
    
    
}

export default NotificacionController