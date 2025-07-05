import axios from 'axios';

export const getUserReservations = async (idHuesped) => {
    console.log("Me estan llamando")
    const ruta = `http://localhost:3000/reservas?huespedId=` + idHuesped
    console.log(ruta)
    try {
        const response = await axios.get(ruta)
        return response.data
    } catch (error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}

export const getAnfitrionReservations = async (idAnfitrion) => {
    const ruta = `http://localhost:3000/alojamientos/reservas/` + idAnfitrion
    console.log(ruta)
    try {
        const response = await axios.get(ruta)
        return response.data
    } catch (error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}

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

export const putReserva = async (reservaId, reserva) => {
    const ruta = `http://localhost:3000/reservas/`+ reservaId;
    try {
        const response = await axios.put(ruta, reserva);
        return { ok: true, data: response.data };
    } catch (error) {
        return { ok: false, error: error.response.data.message }; 
    }
};

export const confirmarReserva = async (reservaId) => {
    const ruta = `http://localhost:3000/gestion/confirmacion/` + reservaId;
    try {
        const response = await axios.patch(ruta);
        return response.data;
    } catch (error) {
        console.error('Error al confirmar la reserva', error);
        return null;
    }
};

export const cancelarReserva = async (reservaId, motivo) => {
    console.log("------DEBUG CANCELAR----")
    console.log(reservaId, { motivo })
    console.log("------------------------")
    const ruta = `http://localhost:3000/gestion/cancelacion/` + reservaId;
    try {
        const response = await axios.patch(ruta, {motivo});
        return response.data;
    } catch (error) {
        console.error('Error al cancelar la reserva', error);
        return null;
    }
};

export const rechazarReserva = async (reservaId, motivo) => {
    const ruta = `http://localhost:3000/gestion/rechazo/` + reservaId;
    try {
        const response = await axios.patch(ruta, {motivo});
        return response.data;
    } catch (error) {
        console.error('Error al rechazar la reserva', error);
        return null;
    }
};