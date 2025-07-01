import axios from 'axios'

export const getAllAccommodations = async (filtros) => {
    let queryParams = createQueryParams(filtros)
    const ruta = `http://localhost:3000/alojamientos` + queryParams
    //console.log("Llamando al back con ruta")
    //console.log(ruta)
    try {
        const response = await axios.get(ruta)
        return response.data.datos // Accedemos a 'data' ya que la info de los alojamientos esta dentro de la clave data. Response devuelve un json con status code, data, etc
    } catch (error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}

export const getAccommodationById = async (id) => {
    console.log("RUTA desde env:", process.env.RUTA_ALOJAMIENTOS);
    const ruta = process.env.RUTA_ALOJAMIENTOS + id
    console.log("id")
    console.log(id)
    console.log("ruta")
    console.log(ruta)
    try {
        const response = await axios.get(ruta)
        return response.data.dato // Accedemos a 'data' ya que la info de los alojamientos esta dentro de la clave data. Response devuelve un json con status code, data, etc
    } catch (error) {
        console.error('Error al obtener el alojamiento con id: ' + id, error)
        return []
    }
}

function createQueryParams(filtros) {
    let queryParams = ""
    if (filtros !== null) {
        queryParams = "?";
        let i = 0
        for (let filtro in filtros) {
            if (filtros[filtro] !== null) {
                if (i !== 0) {
                    queryParams += "&";
                }

                if (filtro === "caracteristicas") {
                    let j = 0
                    for (let caracteristica = 0; caracteristica < filtros[filtro].length; caracteristica++) {
                        if (j !== 0) {
                            queryParams += "&"
                        }
                        queryParams += ("caracteristicas" + "=" + filtros[filtro][caracteristica])
                        j++
                        i++
                    }
                }
                else if (filtro === "coordenadas") {
                    if (filtros[filtro].latitud !== null || filtros[filtro].longitud !== null) {
                        let j = 0
                        for (let coordenada in filtros[filtro]) {
                            if (filtros[filtro][coordenada] !== null && filtros[filtro][coordenada] !== "") {
                                if (j !== 0) {
                                    queryParams += "&"
                                }
                                queryParams += (coordenada + "=" + filtros[filtro][coordenada])
                                j++
                                i++
                            }
                        }
                    }
                }
                else if (filtro === "rangoPrecios") {
                    let j = 0
                    for (let precio = 0; precio < filtros[filtro].length; precio++) {
                        if (j !== 0) {
                            queryParams += "&"
                        }
                        if (precio === 0) queryParams += ("precio_gt" + "=" + filtros[filtro][precio])
                        if (precio === 1) queryParams += ("precio_lt" + "=" + filtros[filtro][precio])
                        j++
                        i++
                    }
                }
                else if (filtro === "fechas") {
                    let j = 0
                    for (let rangoFechas = 0; rangoFechas < filtros[filtro].length; rangoFechas++) {
                        if (j !== 0) {
                            queryParams += "&"
                        }
                        if (rangoFechas === 0) queryParams += ("fechaInicio" + "=" + filtros[filtro][rangoFechas])
                        if (rangoFechas === 1) queryParams += ("fechaFin" + "=" + filtros[filtro][rangoFechas])
                        j++
                        i++
                    }
                }
                else if (filtro === "ubicacion") {
                    if (filtros[filtro].pais !== null) {
                        let j = 0
                        for (let atributoUbicacion in filtros[filtro]) {
                            if (filtros[filtro][atributoUbicacion] !== null && filtros[filtro][atributoUbicacion] !== "") {
                                if (j !== 0) {
                                    queryParams += "&"
                                }
                                queryParams += (atributoUbicacion + "=" + filtros[filtro][atributoUbicacion])
                                j++
                                i++
                            }
                        }
                    }
                }

                else {
                    queryParams += (filtro + "=" + filtros[filtro])
                    i++
                }
            }
        }
    }
    if (queryParams === "?") return ""
    return queryParams
}