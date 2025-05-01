export class NotificacionService {

    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository
    }

    async findUnreadByUser(userId) {
        return await this.notificacionRepository.findUnreadByUser(userId)
    }
}

export default NotificacionService