import axios from 'axios'

const characteristicsRoute = "http://localhost:3000/caracteristicas"

export const getCharacteristics = async () => {
    
    try {
        const characteristics = await axios.get(characteristicsRoute)
        console.log(characteristics.data)
        return characteristics.data
    } catch(error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}