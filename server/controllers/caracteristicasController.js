import { Caracteristica } from "../models/entities/enums/caracteristica.js"

export class CaracteristicasController {

    findAll = (req, res) => {
        const caracteristicas = Object.values(Caracteristica)
        res.status(200).json(caracteristicas)
    }
}