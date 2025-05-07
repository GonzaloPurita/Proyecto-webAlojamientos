
export class ReservasController {
    constructor(reservasService) {
        this.reservasService = reservasService;
    }

    async findAll(req, res) {
        const { page = 1, limit = 10 } = req.query;
        const reservas = await this.reservasService.findAll({ page, limit});  // es el ultimo wait del findAll.
        res.json(reservas);
    };
    
    async create(req, res) {
        const reserva = req.body;
        const { huespedId, alojamientoId, rangoFechas, cantHuespedes } = reserva;
    
        if (typeof huespedId !== "number" || typeof alojamientoId !== "number" || !rangoFechas || typeof cantHuespedes !== "number") {  // que en el body le lleguen numero o strings
          return res.status(400).json({ error: "Datos inválidos" });
        }
    
        const nuevaReserva = await this.reservasService.create(huespedId, alojamientoId, rangoFechas, cantHuespedes);

        res.status(201).json(nuevaReserva);
    }
}