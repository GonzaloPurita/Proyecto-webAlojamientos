
export class ReservasController {
    constructor(reservasService) {
        this.reservasService = reservasService;
    }

    async findAll(req, res) {
        const parametros = req.query;
        const reservas = await this.reservasService.findAll(parametros);
        if (reservas === null) {
            return res.status(204).send();
        }
        res.status(200).json(reservas);
    };

    async findById(req, res) {
        const reserva = await this.reservasService.findById(req.params.id);
        if (reserva === null) {
            return res.status(204).send();
        }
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
        let reserva = null;
        switch (accion) {
            case 'cancelacion':
                reserva = await this.reservasService.updateCancelacion(id, req.body.motivo);
                return res.json(reserva)
            case 'confirmacion':
                reserva = await this.reservasService.updateConfirmacion(id);
                return res.json(reserva)
            case 'rechazo':
                reserva = await this.reservasService.updateRechazo(id, req.body.motivo);
                return res.json(reserva)
            default:
                return res.status(400).json({ error: 'Acción inválida' });
        }
    }
}