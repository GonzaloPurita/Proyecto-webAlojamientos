import { BadRequestError } from "../../errors/birbnbError.js"

export default class QueryFilterFactory {
    constructor(filtros = {}) {
        this.filtros = filtros
        this.query = {}
    }

    crear() {
        this.agregarFiltrosDireccion()
        this.agregarFiltrosPrecio()
        this.agregarFiltroEstandares()
        this.agregarFiltrosCoordenadas()
        //this.validarQueryParams()
        return this.query
    }

    agregarFiltrosDireccion() {
        const { pais, ciudad, calle, altura } = this.filtros

        if (pais) this.query["direccion.ciudad.pais.nombre"] = pais
        if (ciudad) this.query["direccion.ciudad.nombre"] = ciudad
        if (calle && !altura) this.query["direccion.calle"] = calle
        if (calle && altura) {
            this.query["direccion.calle"] = calle
            this.query["direccion.altura"] = altura
        }
    }

    agregarFiltrosPrecio() {
        const { precio_lt, precio_gt } = this.filtros

        if (precio_lt || precio_gt) {
            this.query.precioPorNoche = {}
            if (precio_lt) this.query.precioPorNoche.$lte = Number(precio_lt)
            if (precio_gt) this.query.precioPorNoche.$gte = Number(precio_gt)
        }
    }

    agregarFiltroEstandares() {
        const { cantHuespedes, caracteristicas } = this.filtros

        if (cantHuespedes) this.query.cantHuespedes = Number(cantHuespedes)
        if(Array.isArray(caracteristicas)) this.query.caracteristicas = { $all: caracteristicas}
        if(typeof caracteristicas == "string") this.query.caracteristicas = caracteristicas
    }

    agregarFiltrosCoordenadas() {
        const { latitud, longitud } = this.filtros

        if (latitud && longitud) {
            this.query["direccion.latitud"] = latitud
            this.query["direccion.longitud"] = longitud
        }
    }

    validarQueryParams() {
        if(Object.keys(this.query).length != Object.keys(this.filtros).length) {
            throw new BadRequestError("¡Query Param inválido!")
        } 
    }
}
