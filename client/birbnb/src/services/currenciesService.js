import axios from 'axios'

const monedasRoute = "http://localhost:3000/caracteristicas"

export const getCharacteristics = async () => {
    try {
        const currencies = await axios.get(monedasRoute)
        console.log(currencies.data)
        return currencies.data
    } catch(error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}