

export class AlojamientoController {
    constructor(alojamientoService) {
        this.alojamientoService = alojamientoService
    }

    findAll = async (req, res) => {
        const parametros = req.query
        const alojamientosPaginados = await this.alojamientoService.findAll(parametros)
        res.json(alojamientosPaginados);
    }

    findById = async(req, res) => {
        const id = Number(req.params.id)
        const alojamiento = await this.alojamientoService.findById(id)
        if (!alojamiento)
            return res.status(404).json({error: "alojamiento con id {id} no encontrado"})
        res.json(alojamiento)
    }

    create = async(req, res) => {
        try{
            const alojamiento = this.alojamientoService.create(req.body)
            res.status(201).json(alojamiento)
        } catch(error) {
            log.error("rompio en cargar alojamiento")
            //next(error)
        }
    }
}
