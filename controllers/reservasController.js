export class ReservasController {
    constructor(reservasService) {
        this.reservasService = reservasService;
    }
    
    async create(req, res) {
        const reserva = req.body;
        const { huespedReservadorID, alojamientoID, rangoFechas, cantHuespedes } = reserva;
    
        if (!huespedReservadorID || !alojamientoID || !rangoFechas || !cantHuespedes) {
          return res.status(400).json({ error: "Datos inválidos" });
        }
    
        const nuevaReserva = await this.reservasService.create(huespedReservadorID, alojamientoID, rangoFechas, cantHuespedes);

        res.status(201).json(nuevo);
    }
}