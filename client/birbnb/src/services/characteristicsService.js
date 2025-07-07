import axios from 'axios'

const characteristicsRoute = "https://birbnb-ktw2.onrender.com"

export const getCharacteristics = async () => {
    
    try {
        const characteristics = await axios.get(`${characteristicsRoute}/caracteristicas`)
        return characteristics.data
    } catch(error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}