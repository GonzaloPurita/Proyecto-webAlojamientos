import { FactoryNotificacion } from "../models/entities/notificaciones/factoryNotificacion.js"

export class NotificacionService {

    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository
    }

    async findAll(pageNum,limit){
               
        const page = Math.max(Number(pageNum), 1)
        const limitNum = Math.min(Math.max(Number(limit),1),100)

        let data = await this.notificacionRepository.findAllByPage(page,limitNum)

        const notificaciones = this.mapTODTO(data)

        return {
           notificaciones: notificaciones
        }
    }

    async findAllByUser(userId,pageNum,limit) {
        const notificacionesDeUsuario = await this.notificacionRepository.findAllByUser(userId,pageNum,limit)
        return this.mapTODTO(notificacionesDeUsuario)
    }

    async findUnreadByUser(userId,pageNum,limit) {
        const notificacionesSinLeer = await this.notificacionRepository.findUnreadByUser(userId,pageNum,limit)
        return this.mapTODTO(notificacionesSinLeer)
        
    }   

    async findReadByUser(userId,pageNum,limit){
        const notificacionesLeidas = await this.notificacionRepository.findReadByUser(userId,pageNum,limit)
        return this.mapTODTO(notificacionesLeidas)
    }

    async create(reserva, motivo, motivoCambioEstado){
        const factory = new FactoryNotificacion()
        const nueva = factory.crearNotificacionSegunReserva(reserva, motivo, motivoCambioEstado);
        const notificacionCreada = await this.notificacionRepository.save(nueva)
        return this.toDTO(notificacionCreada);
    }
    
    async createForHuesped(reserva){
        const factory = new FactoryNotificacion()
        const nuevaHuesped = factory.crearNotificacionParaHuesped(reserva)
        const notificacionCreadaHuesped = await this.notificacionRepository.save(nuevaHuesped)
        return this.toDTO(notificacionCreadaHuesped);
    }

    

    async update(id,notificacion){
        notificacion.id = id;
        const notificacionActualizada = await this.notificacionRepository.save(notificacion)
        return this.toDTO(notificacionActualizada)
    }

    async markAsRead(id){
        const notificacionLeida = await this.notificacionRepository.markAsRead(id)
        return this.toDTO(notificacionLeida)
    }

    async countAll(query){
        return this.notificacionRepository.countAll(query)
    }

    async count(criterio){
        return this.notificacionRepository.count(criterio)
    }

    toDTO(notificacion){
        return {
            id: notificacion._id,
            fecha: notificacion.fechaAlta,
            mensaje: notificacion.mensaje,
            usuario: notificacion.usuario,
            leida: notificacion.leida
        }
    }

    mapTODTO(notificaciones){
        return notificaciones.map(notificacion => this.toDTO(notificacion))
    }
}

export default NotificacionService