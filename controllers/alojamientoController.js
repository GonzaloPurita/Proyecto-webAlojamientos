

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
        const alojamiento = req.body
        const {nombre, anfitrion, calle, altura, ciudad, pais} = alojamiento
        if(!nombre || !anfitrion || !calle || altura !== "number" || !ciudad || !pais) //todo hace falta comprobar caso por caso?
            return res.status(400).json({error: "Datos invalidos"})
        
        const nuevo = await this.alojamientoService.create(nombre, anfitrion, precio, cantidadHuespedes)
        if(!nuevo) 
            return res.status(409).json({ error: "alojamiento ya existente" })
        res.status(201).json(nuevo)
    }
}
