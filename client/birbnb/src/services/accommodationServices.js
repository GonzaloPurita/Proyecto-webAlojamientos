import axios from 'axios'
import alojamientos from '../mocks/alojamientos.js'

export const getAllAccommodations = async() => {
    try {
        const response = await axios.get(`http://localhost:3000/alojamientos`)
        return response.data // Accedemos a 'data' ya que la info de los alojamientos esta dentro de la clave data. Response devuelve un json con status code, data, etc
    } catch (error) {
        console.error('Error al obtener los alojamientos', error)
        return alojamientos
    }
}