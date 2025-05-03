import fs from "node:fs/promises"
import path from "node:path"

export class NotificacionRepository {
    static notificacionPath = path.join("data","alojamientos.json")

    async findUnreadByUser(userId) {
        const rawData = JSON.parse(fs.readFileSync(this.filePath, 'utf-8'));
        return rawData.filter(notif => notif.usuario.id === userId && !notif.isRead);
    }

}
