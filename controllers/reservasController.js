
export class ReservasController {
    constructor(reservasService) {
        this.reservasService = reservasService;
    }

    async findAll(req, res) {
        const parametros = req.query
        const reservas = await this.reservasService.findAll(parametros)  // es el ultimo wait del findAll.
        res.json(reservas)
    };

    async findById(req, res) {
        const reserva = await this.reservasService.findById(req.params.id);
        res.json(reserva);
    }
    
    async create(req, res) {
        const reserva = req.body;
        const { huespedId, alojamientoId, rangoFechas, cantHuespedes } = reserva;
    
        if (typeof huespedId !== "number" || typeof alojamientoId !== "number" || !rangoFechas || typeof cantHuespedes !== "number") {  // que en el body le lleguen numero o strings
          return res.status(400).json({ error: "Datos inválidos" });
        }
    
        const nuevaReserva = await this.reservasService.create(huespedId, alojamientoId, rangoFechas, cantHuespedes);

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
}