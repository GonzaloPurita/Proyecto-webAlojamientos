export class AlojamientoController {
    constructor(alojamientoService) {
        this.alojamientoService = alojamientoService
    }

    findAll = (req, res) => {
        const parametros = req.query
        const alojamientosPaginados = this.alojamientoService.findAll(parametros) 
        res.json(alojamientosPaginados);
    }

}
