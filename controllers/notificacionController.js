export class NotificacionController {

    constructor(notificacionService){
        this.notificacionService = notificacionService
    }

    async findUnreadByUser = (req,res) => {
        try {
            const {userId} = req.params;
            if(!userId){
                return res.status(400).json({error: "ID de usuario requerido"})
            }

            const notificaciones = await this.notificacionService.findUnreadByUser(userId);

            if(!notificaciones.lenght){
                return res.status(404).json({message:"No hay notificaciones sin leer"})
            }

            res.jason(notificaciones)
        } catch(error){
            res.status(500).jason({error: "Error interno del servidor"})
        }
    }
//TODO: Endpoint obtener todas las notificaciones 

//TODO: Endpoint para obtener la lista de notificaciones sin leer de un usuario


//TODO: Endpoint para obtener la lista de notificaciones leídas de un usuario


//TODO: Endpoint para marcar una notificación como leída

}

export default NotificacionController