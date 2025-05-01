

export class AlojamientoController {
    constructor(alojamientoService) {
        this.alojamientoService = alojamientoService
    }

    findAll = async (req, res) => {
        const parametros = req.query
        const alojamientosPaginados = await this.alojamientoService.findAll(parametros)
        console.log(alojamientosPaginados.length)
        res.json(alojamientosPaginados);
    }

}
