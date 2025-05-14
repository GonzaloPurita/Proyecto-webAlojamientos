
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
        // if (typeof huespedId !== "string" || typeof alojamientoId !== "number" || !rangoFechas || typeof cantHuespedes !== "number") {  // que en el body le lleguen numero o strings
        //   return res.status(400).json({ error: "Datos inválidos" });
        // }
        // SE VALIDA EN EL SCHEMA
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
    
    async updateCancelacion(req, res) {
        const reserva = await this.reservasService.findById(req.params.id);
        const cancelada = await this.reservasService.updateCancelacion(req.params.id, reserva);
        res.json(cancelada);
    }

}