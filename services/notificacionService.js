export class NotificacionService {

    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository
    }

    async findUnreadByUser(userId) {
        //TODO: hacer logica para encontrar todas las notificaciones sin leer de un usuario
    }

    async findReadByUser(userId){
        //TODO: hacer logica para encontrar todas las notificaciones leidas de un usuario
    }

    
}

export default NotificacionService