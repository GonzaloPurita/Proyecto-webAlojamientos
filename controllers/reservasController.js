
export class ReservasController {
    constructor(reservasService) {
        this.reservasService = reservasService;
    }

    async findAll(req, res) {
        const parametros = req.query;
        const reservas = await this.reservasService.findAll(parametros);
        res.json(reservas);
    };

    async findById(req, res) {
        const reserva = await this.reservasService.findById(req.params.id);
        res.json(reserva);
    }
    
    async create(req, res) {
        const nuevaReserva = await this.reservasService.create(req.body);
        res.status(201).json(nuevaReserva);
    }

    async delete(req, res) {
        await this.reservasService.delete(req.params.id);
        res.status(204).send();
    }

    async update(req, res) {
        const actualizado = await this.reservasService.update(req.params.id, req.body);
        res.json(actualizado);
    }

    async gestionarEstado(req, res) {
        const { accion, id } = req.params;    
        switch (accion) {
            case 'cancelacion':
            return this.reservasService.updateCancelacion(id, req.body);
            case 'aceptacion':
            return this.reservasService.updateAceptacion(id);
            case 'rechazo':
            return this.reservasService.updateRechazo(idy);
            default:
            return res.status(400).json({ error: 'Acción inválida' });
        }
    }
}