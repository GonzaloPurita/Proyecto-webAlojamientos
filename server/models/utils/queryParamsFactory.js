import { BadRequestError } from "../../errors/birbnbError.js";

export default class QueryFilterFactory {
    constructor(filtros = {}) {
        this.filtros = filtros;
        this.etapas = [];
        this.query = {};
    }

    crear() {
        //agregas todos los filtros que se pueden hacer directamente en alojamiento
        this.agregarFiltrosDireccion()
        this.agregarFiltrosPrecio()
        this.agregarFiltroEstandares()
        this.agregarFiltroAnyCaracteristica()
        this.agregarFiltrosCoordenadas()
        
        // si no son nulos, los agregas a los etapas
        if (Object.keys(this.query).length > 0) { //devuelve todos los nombres de las propiedades de query
            this.etapas.push({ $match: this.query })
        }
        this.agregarFiltroDeOrdenamiento()
        // agregas en los etapas el buscar las reservas y popularlas en objetos planos
        this.buscarReservas()
        // agregas en los etapas el filtrar por las que no tiene reservas en el rango consultado
        this.agregarFiltroFechas()
        
        return this.etapas;
    }

    agregarFiltrosDireccion() {
        const { pais, ciudad, calle, altura } = this.filtros;

        if (pais) this.query["direccion.ciudad.pais.nombre"] = pais;
        if (ciudad) this.query["direccion.ciudad.nombre"] = ciudad;
        if (calle && !altura) this.query["direccion.calle"] = calle;
        if (calle && altura) {
            this.query["direccion.calle"] = calle;
            this.query["direccion.altura"] = altura;
        }
    }

    agregarFiltrosPrecio() {
        const { precio_lt, precio_gt } = this.filtros;

        if (precio_lt || precio_gt) {
            this.query.precioPorNoche = {};
            if (precio_lt) this.query.precioPorNoche.$lte = Number(precio_lt);
            if (precio_gt) this.query.precioPorNoche.$gte = Number(precio_gt);
        }
    }

    agregarFiltroEstandares() {
        const { cantHuespedes, caracteristicas } = this.filtros;

        if (cantHuespedes) this.query.cantHuespedes = Number(cantHuespedes);
        if (Array.isArray(caracteristicas)) {
            this.query.caracteristicas = { $all: caracteristicas };
        }
        if (typeof caracteristicas === "string") {
            this.query.caracteristicas = caracteristicas;
        }
    }

    agregarFiltroAnyCaracteristica() {
        const { caracteristicasAny } = this.filtros
        if (Array.isArray(caracteristicasAny) && caracteristicasAny.length > 0) 
            this.query.caracteristicas = { $in: caracteristicasAny }
        
        if (typeof caracteristicasAny === "string") {
            this.query.caracteristicas = caracteristicasAny;
        }
    }

    agregarFiltrosCoordenadas() {
        const { latitud, longitud } = this.filtros;

        if (latitud && longitud) {
            this.query["direccion.latitud"] = latitud;
            this.query["direccion.longitud"] = longitud;
        }
    }

    agregarFiltroFechas() {
        const { fechaInicio, fechaFin } = this.filtros;

        if (fechaInicio && fechaFin) {
            const fechaInicioDate = new Date(fechaInicio);
            const fechaFinDate = new Date(fechaFin);

            this.etapas.push({
                $match: {
                    reservas: {
                        $not: { 
                            $elemMatch: { // esto devuelve si algun elemento cumple y lo anterior lo niega para que este bien la logica
                                "rangoFechas.fechaInicio": { $lt: fechaFinDate },
                                "rangoFechas.fechaFin": { $gt: fechaInicioDate }
                            }
                        }
                    }
                }
            });
        }
    }

    agregarFiltroDeOrdenamiento() {
        const raw = this.filtros.ordenPorPrecio;
        const ordenPorPrecio = Number(raw);

        if (ordenPorPrecio === 0 || ordenPorPrecio === 1) {
            const direccion = ordenPorPrecio === 1 ? -1 : 1;
            this.etapas.push({ $sort: { precioPorNoche: direccion } });
        }
    }

    // va a buscar las reservas de ese alojamiento usando el id como clave
    buscarReservas(){
        this.etapas.push({
            $lookup: { // funciona como un populate pero lo trae como dato plano
                from: "reservas",
                localField: "reservas",
                foreignField: "_id",
                as: "reservas"
            }
        });
    }
}