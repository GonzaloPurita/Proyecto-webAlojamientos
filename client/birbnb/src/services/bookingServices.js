import axios from 'axios';

export const postReserva = async (reserva) => {
    const ruta = `http://localhost:3000/reservas`;
    try {
        const response = await axios.post(ruta, reserva);
        return response.data;
    } catch (error) {
        console.error('Error al crear la reserva', error);
        return null;
    }
};