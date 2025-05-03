
export class ReservasController {
    constructor(reservasService) {
        this.reservasService = reservasService;
    }

    async findAll(req, res) {
        const reservas = await this.reservasService.findAll();  // es el ultimo wait del findAll.
        res.toDTO(reservas);
    };
    
    async create(req, res) {
        const reserva = req.body;
        const { huespedReservadorID, alojamientoID, rangoFechas, cantHuespedes } = reserva;  // TODO: y si en el futuro hay mas atributos?
    
        if (typeof huespedReservadorID !== "number" || typeof alojamientoID !== "number" || !rangoFechas || typeof cantHuespedes !== "number") {  // que en el body le lleguen numero o strings
          return res.status(400).json({ error: "Datos inválidos" });
        }
    
        const nuevaReserva = await this.reservasService.create(reserva);

        res.status(201).json(nuevaReserva);
    }
}