import { Moneda } from "../models/entities/enums/moneda.js"

export class MonedasController {

    findAll = (req, res) => {
        const monedas = Object.values(Moneda)
        res.status(200).json(monedas)
    }
}