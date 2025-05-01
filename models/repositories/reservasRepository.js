

export class ReservasRepository {
    //static reservasPath = path.join("data", "reservas.json")    // TODO: Tal vez estaria bueno tener temporalmente un archivo en memoria con las reservas, al igual q con los alojamientos, etc
                                                                  // O simplemente una lista en repository (temporal)
    
    async save(reserva) {
        const reservas = await this.findAll()
        // Si reserva tuviera un ID, lo asignamos aca
        reservas.push(reserva)
        const reservaDTO = mapToDTOReservaInput(prods) 
        //await fs.writeFile(ReservasRepository.reservasPath, JSON.stringify(reservaDTO))   //?? Si es q usamos lo del archivo en memoria
        return reserva
    }

    async findAll() {
        const data = await fs.readFile(ReservasRepository.reservasPath)  //?? Nuevamente, si es q usamos lo del archivo en memoria
        const reservaDTO = JSON.parse(data)  
        const reservas = mapToProducts(reservas)  
        return reservas
    }
}