export class HuespedesController {
    constructor(huespedesService) {
        this.huespedesService = huespedesService;
    }
    
    async create(req, res) {
        const huesped = req.body;
        const { nombre, email, tipo } = huesped;
    
        if (typeof nombre !== "string" || typeof email !== "string" || typeof tipo !== "string") {  // que en el body le lleguen numero o strings
          return res.status(400).json({ error: "Datos inválidos" });
        }
    
        const nuevoHuesped = await this.huespedesService.create(nombre, email, tipo);

        res.status(201).json(nuevoHuesped);
    }
}