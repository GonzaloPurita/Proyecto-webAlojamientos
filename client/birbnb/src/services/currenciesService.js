import axios from 'axios'

const monedasRoute = 'https://birbnb-ktw2.onrender.com'

export const getCharacteristics = async () => {
    try {
        const currencies = await axios.get(monedasRoute)
        return currencies.data
    } catch(error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}