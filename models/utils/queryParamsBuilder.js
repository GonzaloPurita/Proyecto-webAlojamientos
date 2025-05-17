export default class QueryFilterBuilder {
    constructor(filtros = {}) {
        this.filtros = filtros
        this.query = {}
    }

    build() {
        this.agregarFiltrosDireccion()
        this.agregarFiltrosPrecio()
        this.añadirFiltroEstandares()
        this.agregarFiltrosCoordenadas()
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
            if (precio_lt) this.query.precioPorNoche.$lt = Number(precio_lt)
            if (precio_gt) this.query.precioPorNoche.$gt = Number(precio_gt)
        }
    }

    añadirFiltroEstandares() {
        const { cantHuespedes, caracteristicas } = this.filtros

        if (cantHuespedes) this.query.cantHuespedes = Number(cantHuespedes)
        if (caracteristicas) this.query.caracteristicas = caracteristicas
    }

    agregarFiltrosCoordenadas() {
        const { latitud, longitud } = this.filtros

        if (latitud && longitud) {
            this.query["direccion.latitud"] = latitud
            this.query["direccion.longitud"] = longitud
        }
    }
}
