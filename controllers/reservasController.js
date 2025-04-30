export class ReservasController {
    constructor(reservasService) {
        this.reservasService = reservasService;
    }
    
    async create(req, res) {
        const reserva = req.body;
        const { huespedReservador, alojamiento, rangoFechas, cantHuespedes } = reserva;
    
        if (!huespedReservador || !alojamiento || !rangoFechas || !cantHuespedes) {
          return res.status(400).json({ error: "Datos inválidos" });
        }
    
        const nuevaReserva = await this.reservasService.create(huespedReservador, alojamiento, rangoFechas, cantHuespedes);

        res.status(201).json(nuevo);
    }
}