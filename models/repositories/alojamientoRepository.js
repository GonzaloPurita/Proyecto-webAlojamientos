export class AlojamientoRepository {
    constructor() {
        this.alojamientos = []
    }
    
    findall() {
        const data = baseDeDatos
        const dataObjects = JSON.parse(data)
        const alojamientos = mapToAlojamientos(dataObjects)
        return alojamientos
     }

    findByPage(pageNum, limitNum) {
        const alojamientos = this.findall()
        const offset = (pageNum - 1) * limitNum
        return alojamientos.slice(offset, offset + limitNum)
    }

    countAll() {
        const alojamientos = this.findall()
        return alojamientos.length()
    }
} 

function mapToAlojamientos(dataObjects) {
    return dataObjects.map(mapToAlojamiento)
}

function mapToAlojamiento(dataObject) {
    const { anifitrion, nombre, direccion} = dataObject
    const alojamiento = new Alojamiento(anifitrion, nombre, direccion)
    //todo implementacion del id(no se como funciona en la base de datos)
    return alojamiento
}