import { mapToDTOReservaOutput } from "../../funcionesMAP"


export class ReservasRepository {
    static reservasPath = path.join("data", "reservas.json")    // TODO: Tal vez estaria bueno tener temporalmente un archivo en memoria con las reservas, al igual q con los alojamientos, etc
                                                                  // O simplemente una lista en repository (temporal)
    
    async findAll() {
        const data = await fs.readFile(ReservasRepository.reservasPath)  // leo los json del archivo
        const dataReservas = JSON.parse(data)  // a objetos js pelados
        const reservas = mapToReservaOutput(dataReservas)  // los parseo a objetos de la clase reserva
        return reservas
    }

    async save(reserva) {  // le llega la reserva ya parseada a la clase reserva
        const reservas = await this.findAll()
        reserva.id = reservas.length +1
        reservas.push(reserva)
        const reservasDTO = mapToDTOReservaOutput(reservas)  // los paso a json para guardarlos en el archivo
        await fs.writeFile(ReservasRepository.reservasPath, JSON.stringify(reservasDTO))
        return reserva  // devuelvo la reserva ya guardada, con el id asignado
    }
}