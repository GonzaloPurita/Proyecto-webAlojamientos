import axios from 'axios'
//import dotenv from "dotenv"
//dotenv.config()
import dayjs from 'dayjs'
import isBetween from 'dayjs/plugin/isBetween.js'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore.js'
dayjs.extend(isBetween)
dayjs.extend(isSameOrBefore)

const BASIC_URL_ACCOMMODATION = `https://birbnb-ktw2.onrender.com`

export const getAllAccommodations = async (filtros) => {
    let queryParams = createQueryParams(filtros)
    const ruta = `${BASIC_URL_ACCOMMODATION}/alojamientos` + queryParams
    try {
        console.log(queryParams)
        const response = await axios.get(ruta)
        return response.data.datos // Accedemos a 'data' ya que la info de los alojamientos esta dentro de la clave data. Response devuelve un json con status code, data, etc
    } catch (error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}

export const postAlojamiento = async (alojamiento) => {
    const ruta = `${BASIC_URL_ACCOMMODATION}/alojamientos`;
    try {
        const response = await axios.post(ruta, alojamiento);
        console.log("esto devuelve el back")
        return response.data;
    } catch (error) {
        console.error('Error al crear el alojamiento', error);
        return null;
    }
};

export const getAlojamientosByAnfitrion = async (idAnfitrion) => {
    console.log("Buscando alojamientos con id", idAnfitrion)
    const ruta = `${BASIC_URL_ACCOMMODATION}/anfitrion/${idAnfitrion}/alojamientos`
    try {
        const response = await axios.get(ruta)
        console.log("Respuesta", response)
        return response.data
    } catch (error) {
        console.error('Error al obtener los alojamientos', error)
        return []
    }
}

export const getAccommodationById = async (id) => {
    const ruta = `${BASIC_URL_ACCOMMODATION}/alojamientos/` + id
    try {
        const response = await axios.get(ruta)
        return response.data // Accedemos a 'data' ya que la info de los alojamientos esta dentro de la clave data. Response devuelve un json con status code, data, etc
    } catch (error) {
        console.error('Error al obtener el alojamiento con id: ' + id, error)
        return []
    }
}

export const getWeekendAccommodations = async() => {
    try {
        const poolFilter = {caracteristicas: ["piscina"]}
        const wkndAccommodations = await getAllAccommodations(poolFilter)
        return wkndAccommodations
    } catch(error) {
        console.error('Error al obtener el alojamiento con id: ' + error)
        return []
    }
}

export const getRelatedAccommodations = async (characteristics) => {
    try {
        const accommodations = await getAllAccommodations(characteristics)
        return accommodations
    } catch(error) {
        console.error('Error al obtener el alojamiento con id: ' + error)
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

                if (filtro === "caracteristicas" || filtro === "caracteristicasAny") {
                    const key = filtro; // puede ser caracteristicas o caracteristicasAny
                    let j = 0;
                    for (let c of filtros[filtro]) {
                        if (j !== 0) queryParams += "&";
                        queryParams += `${key}=${encodeURIComponent(c)}`;
                        j++;
                        i++;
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

export function obtenerFechasOcupadas(alojamiento) {
  const fechasOcupadas = new Set()

  if(alojamiento){
    if(Array.isArray(alojamiento.reservas)){
        // Agregar fechas ocupadas por reservas
            alojamiento.reservas.forEach(reserva => {
            const inicio = dayjs(reserva.rangoFechas.fechaInicio).startOf('day')
            const fin = dayjs(reserva.rangoFechas.fechaFin).startOf('day')
    
            for (
            let fecha = inicio.clone();
            fecha.isSameOrBefore(fin);
            fecha = fecha.add(1, 'day')
            ) {
            fechasOcupadas.add(fecha.format('YYYY-MM-DD'))
            }
        })
    }
    }
  // Agregar todas las fechas anteriores a hoy
  const hoy = dayjs().startOf('day')
  const fechaMinima = dayjs('2025-01-01') // Puedes cambiar esta fecha según tu caso

  for (
    let fecha = fechaMinima.clone();
    fecha.isBefore(hoy);
    fecha = fecha.add(1, 'day')
  ) {
    fechasOcupadas.add(fecha.format('YYYY-MM-DD'))
  }

  return Array.from(fechasOcupadas).map(fecha => dayjs(fecha))
}


let alojamiento = {
        "id": "6868335cd5a2d3821b79ee59",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Cabaña del Bosque",
        "descripcion": "La mejor cabaña con las mejores vistas",
        "precioPorNoche": 45,
        "moneda": "dolar",
        "horarioCheckIn": "16:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. San Martin",
            "altura": "7654",
            "ciudad": {
                "nombre": "Bariloche",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee5c"
                },
                "_id": "6868335cd5a2d3821b79ee5b"
            },
            "latitud": "-41.1335",
            "longitud": "-71.3103",
            "_id": "6868335cd5a2d3821b79ee5a"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Cabaña entre los árboles",
                "path": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/330637218.jpg?k=a296f5b9afd0ea14fb0af08f58381360782709183648ea06aea2b75b49f03b18&o=&hp=1",
                "_id": "6868335cd5a2d3821b79ee5d"
            },
            {
                "descripcion": "Living de la cabaña",
                "path": "https://bariloche.org/wp-content/uploads/2014/11/alojamientodemontana.jpg",
                "_id": "6868335cd5a2d3821b79ee5e"
            }
        ]
    }

const todosLosAlojamientos = [
    {
        "id": "6868335cd5a2d3821b79ee38",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Loft Céntrico en Recoleta",
        "descripcion": "Encantador loft cerca de los principales museos y cafés.",
        "precioPorNoche": 7000,
        "moneda": "dolar",
        "horarioCheckIn": "14:00",
        "horarioCheckOut": "11:00",
        "direccion": {
            "calle": "Calle Junín",
            "altura": "1123",
            "ciudad": {
                "nombre": "Buenos Aires",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee3b"
                },
                "_id": "6868335cd5a2d3821b79ee3a"
            },
            "latitud": "-34.5895",
            "longitud": "-58.3929",
            "_id": "6868335cd5a2d3821b79ee39"
        },
        "cantHuespedes": 4,
        "caracteristicas": [
            "wifi",
            "piscina"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista del living moderno",
                "path": "https://www.zonaprop.com.ar/noticias/wp-content/uploads/2023/08/loft.jpeg",
                "_id": "6868335cd5a2d3821b79ee3c"
            },
            {
                "descripcion": "Vista lateral",
                "path": "https://revistaaldaba.com/wp-content/uploads/2021/01/lof1-scaled.jpg",
                "_id": "6868335cd5a2d3821b79ee3d"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee43",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Casa Familiar con Jardín",
        "descripcion": "Ideal para familias, amplia casa con jardín privado.",
        "precioPorNoche": 9000,
        "moneda": "dolar",
        "horarioCheckIn": "13:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. Belgrano",
            "altura": "456",
            "ciudad": {
                "nombre": "Córdoba",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee46"
                },
                "_id": "6868335cd5a2d3821b79ee45"
            },
            "latitud": "-31.4167",
            "longitud": "-64.1833",
            "_id": "6868335cd5a2d3821b79ee44"
        },
        "cantHuespedes": 6,
        "caracteristicas": [
            "wifi",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Casa de frente",
                "path": "https://www.all-units.nl/wp-content/uploads/2022/06/PHOTO-2022-04-12-11-13-02-2.jpg",
                "_id": "6868335cd5a2d3821b79ee47"
            },
            {
                "descripcion": "Vista al campo",
                "path": "https://i.blogs.es/37ba66/trabajar-en-el-campo/1366_521.jpg",
                "_id": "6868335cd5a2d3821b79ee48"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee4e",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Departamento con Vista al Río",
        "descripcion": "Moderno departamento con vista al Río de la Plata.",
        "precioPorNoche": 8500,
        "moneda": "dolar",
        "horarioCheckIn": "15:00",
        "horarioCheckOut": "11:00",
        "direccion": {
            "calle": "Olga Cossettini",
            "altura": "1540",
            "ciudad": {
                "nombre": "Buenos Aires",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee51"
                },
                "_id": "6868335cd5a2d3821b79ee50"
            },
            "latitud": "-34.6047",
            "longitud": "-58.3621",
            "_id": "6868335cd5a2d3821b79ee4f"
        },
        "cantHuespedes": 3,
        "caracteristicas": [
            "wifi",
            "piscina",
            "estacionamiento"
        ],
        "reservas": [
            {
                "_id": "68683925d5a2d3821b79f0ea",
                "huespedReservador": "68683249d5a2d3821b79ed1a",
                "alojamiento": "6868335cd5a2d3821b79ee4e",
                "rangoFechas": {
                    "fechaInicio": "2025-07-09T03:00:00.000Z",
                    "fechaFin": "2025-07-10T03:00:00.000Z",
                    "_id": "68683925d5a2d3821b79f0eb"
                },
                "cantHuespedes": 2,
                "estado": "pendiente",
                "precioPorNoche": 8500,
                "fechaAlta": "2025-07-04T20:27:17.732Z",
                "createdAt": "2025-07-04T20:27:17.733Z",
                "updatedAt": "2025-07-04T20:27:17.733Z",
                "__v": 0
            }
        ],
        "fotos": [
            {
                "descripcion": "Vista desde el balcón",
                "path": "https://assets.architecturaldigest.in/photos/62e1222e9e358822d96a421b/master/pass/5%20balcony%20design%20ideas%20to%20create%20a%20cozy%20outdoor%20space%20during%20the%20monsoon.jpg",
                "_id": "6868335cd5a2d3821b79ee52"
            },
            {
                "descripcion": "Vista al río",
                "path": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/402520933.jpg?k=db32f055b5550edb67a0a493e19d14fe6c2e2c035bdf3b3d2b0824407e918689&o=&hp=1",
                "_id": "6868335cd5a2d3821b79ee53"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee59",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Cabaña del Bosque",
        "descripcion": "La mejor cabaña con las mejores vistas",
        "precioPorNoche": 45,
        "moneda": "dolar",
        "horarioCheckIn": "16:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. San Martin",
            "altura": "7654",
            "ciudad": {
                "nombre": "Bariloche",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee5c"
                },
                "_id": "6868335cd5a2d3821b79ee5b"
            },
            "latitud": "-41.1335",
            "longitud": "-71.3103",
            "_id": "6868335cd5a2d3821b79ee5a"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Cabaña entre los árboles",
                "path": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/330637218.jpg?k=a296f5b9afd0ea14fb0af08f58381360782709183648ea06aea2b75b49f03b18&o=&hp=1",
                "_id": "6868335cd5a2d3821b79ee5d"
            },
            {
                "descripcion": "Living de la cabaña",
                "path": "https://bariloche.org/wp-content/uploads/2014/11/alojamientodemontana.jpg",
                "_id": "6868335cd5a2d3821b79ee5e"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee64",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Loft céntrico con vista al lago",
        "descripcion": "El mejor loft con vista al lago",
        "precioPorNoche": 47,
        "moneda": "dolar",
        "horarioCheckIn": "13:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. Maradiaga",
            "altura": "7654",
            "ciudad": {
                "nombre": "Bariloche",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee67"
                },
                "_id": "6868335cd5a2d3821b79ee66"
            },
            "latitud": "-41.1335",
            "longitud": "-71.3103",
            "_id": "6868335cd5a2d3821b79ee65"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista desde el loft",
                "path": "https://q-xx.bstatic.com/xdata/images/hotel/max500/474688160.jpg?k=0071a494b26e90d7adefb52d609dc630c9345f2a863d0c80cb545f3ad68818f4&o=",
                "_id": "6868335cd5a2d3821b79ee68"
            },
            {
                "descripcion": "Living de la cabaña",
                "path": "https://bariloche.org/wp-content/uploads/2014/11/alojamientodemontana.jpg",
                "_id": "6868335cd5a2d3821b79ee69"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee6f",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Dúplex con jardín",
        "descripcion": "Un duplex con jardin muy lindo",
        "precioPorNoche": 38,
        "moneda": "dolar",
        "horarioCheckIn": "18:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. Maradiaga",
            "altura": "845",
            "ciudad": {
                "nombre": "Bariloche",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee72"
                },
                "_id": "6868335cd5a2d3821b79ee71"
            },
            "latitud": "-41.1335",
            "longitud": "-71.3103",
            "_id": "6868335cd5a2d3821b79ee70"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista desde afuera",
                "path": "https://http2.mlstatic.com/D_NQ_NP_966701-MLA85222956752_062025-O.webp",
                "_id": "6868335cd5a2d3821b79ee73"
            },
            {
                "descripcion": "Living de la cabaña",
                "path": "https://bariloche.org/wp-content/uploads/2014/11/alojamientodemontana.jpg",
                "_id": "6868335cd5a2d3821b79ee74"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee7a",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Estudio Minimalista en Palermo",
        "descripcion": "Estudio bien ubicado con diseño moderno.",
        "precioPorNoche": 5000,
        "moneda": "dolar",
        "horarioCheckIn": "13:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Calle Armenia",
            "altura": "1883",
            "ciudad": {
                "nombre": "Buenos Aires",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee7d"
                },
                "_id": "6868335cd5a2d3821b79ee7c"
            },
            "latitud": "-34.5861",
            "longitud": "-58.4301",
            "_id": "6868335cd5a2d3821b79ee7b"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Interior del estudio",
                "path": "https://png.pngtree.com/thumb_back/fh260/background/20230616/pngtree-contemporary-minimalist-studio-with-wooden-accents-3d-render-image_3628137.jpg",
                "_id": "6868335cd5a2d3821b79ee7e"
            },
            {
                "descripcion": "Interior del estudio",
                "path": "https://www.parati.com.ar/wp-content/uploads/2022/04/JUDITH-BABOUR-LIBERTADOR-PH_FEDERICO_KULEKDJIAN-040-20220207-749x561.jpg.webp",
                "_id": "6868335cd5a2d3821b79ee7f"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79ee85",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Penthouse en Puerto Madero",
        "descripcion": "Lujoso penthouse con terraza panorámica.",
        "precioPorNoche": 15000,
        "moneda": "dolar",
        "horarioCheckIn": "15:00",
        "horarioCheckOut": "12:00",
        "direccion": {
            "calle": "Juana Manso",
            "altura": "2034",
            "ciudad": {
                "nombre": "Buenos Aires",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335dd5a2d3821b79ee88"
                },
                "_id": "6868335dd5a2d3821b79ee87"
            },
            "latitud": "-34.6084",
            "longitud": "-58.3622",
            "_id": "6868335dd5a2d3821b79ee86"
        },
        "cantHuespedes": 8,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "piscina",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Terraza con vista 360°",
                "path": "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/VUXVYXC76FFJ5L7CG7FIZUVCTQ.jpg",
                "_id": "6868335dd5a2d3821b79ee89"
            },
            {
                "descripcion": "Vista del living",
                "path": "https://s3.amazonaws.com/arc-wordpress-client-uploads/infobae-wp/wp-content/uploads/2017/12/12114237/17.Dining-1.jpg",
                "_id": "6868335dd5a2d3821b79ee8a"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79ee90",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Departamento Clásico en San Telmo",
        "descripcion": "Encanto histórico en pleno barrio bohemio.",
        "precioPorNoche": 5800,
        "moneda": "dolar",
        "horarioCheckIn": "14:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Defensa",
            "altura": "1230",
            "ciudad": {
                "nombre": "Buenos Aires",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335dd5a2d3821b79ee93"
                },
                "_id": "6868335dd5a2d3821b79ee92"
            },
            "latitud": "-34.6182",
            "longitud": "-58.3737",
            "_id": "6868335dd5a2d3821b79ee91"
        },
        "cantHuespedes": 4,
        "caracteristicas": [
            "wifi"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Decoración vintage",
                "path": "https://d1v2p1s05qqabi.cloudfront.net/4540199/1669574676.jpg",
                "_id": "6868335dd5a2d3821b79ee94"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79ee99",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Monoambiente Económico",
        "descripcion": "Práctico y económico, ideal para una corta estadía.",
        "precioPorNoche": 3500,
        "moneda": "dolar",
        "horarioCheckIn": "12:00",
        "horarioCheckOut": "09:00",
        "direccion": {
            "calle": "Carlos Calvo",
            "altura": "2777",
            "ciudad": {
                "nombre": "Rosario",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335dd5a2d3821b79ee9c"
                },
                "_id": "6868335dd5a2d3821b79ee9b"
            },
            "latitud": "-32.9542",
            "longitud": "-60.6405",
            "_id": "6868335dd5a2d3821b79ee9a"
        },
        "cantHuespedes": 1,
        "caracteristicas": [
            "wifi"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Cama y mesa",
                "path": "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/OIDUFKXGDNG5HIYNHCTJVYCOSU.jpg",
                "_id": "6868335dd5a2d3821b79ee9d"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eea2",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Apartamento frente al mar",
        "descripcion": "Disfrutá del amanecer desde el balcón sobre la playa.",
        "precioPorNoche": 8900,
        "moneda": "dolar",
        "horarioCheckIn": "15:00",
        "horarioCheckOut": "11:00",
        "direccion": {
            "calle": "Costanera",
            "altura": "500",
            "ciudad": {
                "nombre": "Mar del Plata",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335dd5a2d3821b79eea5"
                },
                "_id": "6868335dd5a2d3821b79eea4"
            },
            "latitud": "-38.0055",
            "longitud": "-57.5426",
            "_id": "6868335dd5a2d3821b79eea3"
        },
        "cantHuespedes": 5,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "piscina"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista al mar desde el living",
                "path": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/33/06/53/vista-de-un-balcon.jpg?w=1200&h=-1&s=1",
                "_id": "6868335dd5a2d3821b79eea6"
            },
            {
                "descripcion": "Vista del living",
                "path": "https://a0.muscache.com/im/pictures/c554fe78-ec9e-49af-9cd7-89595246c07e.jpg",
                "_id": "6868335dd5a2d3821b79eea7"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eead",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Dúplex de Diseño en Villa Crespo",
        "descripcion": "Dúplex moderno con terraza privada en zona tranquila.",
        "precioPorNoche": 6200,
        "moneda": "dolar",
        "horarioCheckIn": "14:00",
        "horarioCheckOut": "10:30",
        "direccion": {
            "calle": "Thames",
            "altura": "1344",
            "ciudad": {
                "nombre": "Buenos Aires",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335dd5a2d3821b79eeb0"
                },
                "_id": "6868335dd5a2d3821b79eeaf"
            },
            "latitud": "-34.5982",
            "longitud": "-58.4421",
            "_id": "6868335dd5a2d3821b79eeae"
        },
        "cantHuespedes": 4,
        "caracteristicas": [
            "wifi",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Terraza con parrilla",
                "path": "https://i.ytimg.com/vi/-DHUfq02Qno/maxresdefault.jpg",
                "_id": "6868335dd5a2d3821b79eeb1"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eeb6",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Ático con Vista a la Torre Eiffel",
        "descripcion": "Disfruta París desde un acogedor ático con balcón privado.",
        "precioPorNoche": 130,
        "moneda": "dolar",
        "horarioCheckIn": "15:00",
        "horarioCheckOut": "11:00",
        "direccion": {
            "calle": "Rue de l'Université",
            "altura": "47",
            "ciudad": {
                "nombre": "París",
                "pais": {
                    "nombre": "Francia",
                    "_id": "6868335dd5a2d3821b79eeb9"
                },
                "_id": "6868335dd5a2d3821b79eeb8"
            },
            "latitud": "48.8594",
            "longitud": "2.3051",
            "_id": "6868335dd5a2d3821b79eeb7"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista a la Torre Eiffel",
                "path": "https://www.barnes-international.com/images/visuels_articles/1011_SbyaH_v.jpg",
                "_id": "6868335dd5a2d3821b79eeba"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eebf",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Villa Privada en Bali",
        "descripcion": "Rodeada de arrozales, perfecta para relajarse.",
        "precioPorNoche": 180,
        "moneda": "dolar",
        "horarioCheckIn": "14:00",
        "horarioCheckOut": "11:00",
        "direccion": {
            "calle": "Jl. Raya Ubud",
            "altura": "888",
            "ciudad": {
                "nombre": "Ubud",
                "pais": {
                    "nombre": "Indonesia",
                    "_id": "6868335dd5a2d3821b79eec2"
                },
                "_id": "6868335dd5a2d3821b79eec1"
            },
            "latitud": "-8.5061",
            "longitud": "115.2625",
            "_id": "6868335dd5a2d3821b79eec0"
        },
        "cantHuespedes": 4,
        "caracteristicas": [
            "wifi",
            "piscina",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Piscina en medio de la selva",
                "path": "https://imgcap.capturetheatlas.com/wp-content/uploads/2019/05/villas-at-visesa-ubud.jpg",
                "_id": "6868335dd5a2d3821b79eec3"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eec8",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Apartamento Central en Tokio",
        "descripcion": "A pasos de Shibuya y rodeado de cultura japonesa.",
        "precioPorNoche": 110,
        "moneda": "dolar",
        "horarioCheckIn": "16:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Shibuya-ku",
            "altura": "NaN",
            "ciudad": {
                "nombre": "Tokio",
                "pais": {
                    "nombre": "Japón",
                    "_id": "6868335dd5a2d3821b79eecb"
                },
                "_id": "6868335dd5a2d3821b79eeca"
            },
            "latitud": "35.6618",
            "longitud": "139.7041",
            "_id": "6868335dd5a2d3821b79eec9"
        },
        "cantHuespedes": 3,
        "caracteristicas": [
            "wifi",
            "estacionamiento"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista del skyline nocturno",
                "path": "https://static.holidu.com/cms/7233/l/24008.jpg",
                "_id": "6868335dd5a2d3821b79eecc"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eed1",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Cabin en las Montañas Rocosas",
        "descripcion": "Refugio cálido con chimenea y nieve afuera.",
        "precioPorNoche": 150,
        "moneda": "dolar",
        "horarioCheckIn": "15:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Aspen Dr",
            "altura": "255",
            "ciudad": {
                "nombre": "Aspen",
                "pais": {
                    "nombre": "Estados Unidos",
                    "_id": "6868335dd5a2d3821b79eed4"
                },
                "_id": "6868335dd5a2d3821b79eed3"
            },
            "latitud": "39.1911",
            "longitud": "-106.8175",
            "_id": "6868335dd5a2d3821b79eed2"
        },
        "cantHuespedes": 6,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Cabina entre la nieve",
                "path": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/497451133.jpg?k=6643456f04800583ef703ce6f7f05f4678cf80285b5e4ffe0f192068fe975403&o=&hp=1",
                "_id": "6868335dd5a2d3821b79eed5"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eeda",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Casa Colonial en Cartagena",
        "descripcion": "Casa colorida con patio interior colonial.",
        "precioPorNoche": 95,
        "moneda": "dolar",
        "horarioCheckIn": "13:00",
        "horarioCheckOut": "11:00",
        "direccion": {
            "calle": "Calle de la Tablada",
            "altura": "27",
            "ciudad": {
                "nombre": "Cartagena",
                "pais": {
                    "nombre": "Colombia",
                    "_id": "6868335dd5a2d3821b79eedd"
                },
                "_id": "6868335dd5a2d3821b79eedc"
            },
            "latitud": "10.4236",
            "longitud": "-75.5460",
            "_id": "6868335dd5a2d3821b79eedb"
        },
        "cantHuespedes": 4,
        "caracteristicas": [
            "wifi",
            "piscina"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Casa colonial con piscina",
                "path": "https://www.eluniversal.com.co/resizer/v2/ER5JSJ52TVC3TLBP2YOX3UTIZA.jpg?auth=f475201c9f733c66c1b35cd1db1244f8cba790bbd8b76eca296a8e6a29dabbec&smart=true&width=1200&height=800&quality=70",
                "_id": "6868335dd5a2d3821b79eede"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eee3",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Estudio en el Centro de Roma",
        "descripcion": "A pocos metros del Coliseo y el Foro Romano.",
        "precioPorNoche": 120,
        "moneda": "dolar",
        "horarioCheckIn": "14:00",
        "horarioCheckOut": "10:30",
        "direccion": {
            "calle": "Via Cavour",
            "altura": "210",
            "ciudad": {
                "nombre": "Roma",
                "pais": {
                    "nombre": "Italia",
                    "_id": "6868335dd5a2d3821b79eee6"
                },
                "_id": "6868335dd5a2d3821b79eee5"
            },
            "latitud": "41.8955",
            "longitud": "12.4963",
            "_id": "6868335dd5a2d3821b79eee4"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "estacionamiento"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Interior moderno y acogedor",
                "path": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/04/35/9b/49/hotel-colosseum.jpg?w=1200&h=-1&s=1",
                "_id": "6868335dd5a2d3821b79eee7"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eeec",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Dúplex en Ciudad del Cabo",
        "descripcion": "Vistas espectaculares de Table Mountain.",
        "precioPorNoche": 140,
        "moneda": "dolar",
        "horarioCheckIn": "15:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Kloof Street",
            "altura": "89",
            "ciudad": {
                "nombre": "Ciudad del Cabo",
                "pais": {
                    "nombre": "Sudáfrica",
                    "_id": "6868335dd5a2d3821b79eeef"
                },
                "_id": "6868335dd5a2d3821b79eeee"
            },
            "latitud": "-33.9321",
            "longitud": "18.4086",
            "_id": "6868335dd5a2d3821b79eeed"
        },
        "cantHuespedes": 5,
        "caracteristicas": [
            "wifi",
            "piscina",
            "estacionamiento"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista desde el muelle al atardecer",
                "path": "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/bltdada133d64f5c7c6/67d35f8bcca70a37df39dd64/iStock-2066510109-HEADERMOBILE_(1).jpg?format=webp&quality=60&width=1440",
                "_id": "6868335dd5a2d3821b79eef0"
            }
        ]
    },
    {
        "id": "6868335dd5a2d3821b79eef5",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Casa en las afueras de Sídney",
        "descripcion": "Moderna casa ideal para grupos grandes.",
        "precioPorNoche": 200,
        "moneda": "dolar",
        "horarioCheckIn": "13:00",
        "horarioCheckOut": "11:00",
        "direccion": {
            "calle": "George St",
            "altura": "4567",
            "ciudad": {
                "nombre": "Sídney",
                "pais": {
                    "nombre": "Australia",
                    "_id": "6868335dd5a2d3821b79eef8"
                },
                "_id": "6868335dd5a2d3821b79eef7"
            },
            "latitud": "-33.8688",
            "longitud": "151.2093",
            "_id": "6868335dd5a2d3821b79eef6"
        },
        "cantHuespedes": 10,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Espacio abierto con jardín",
                "path": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/15/a4/a7/rooftop-view-from-sydney.jpg?w=900&h=500&s=1",
                "_id": "6868335dd5a2d3821b79eef9"
            }
        ]
    }
]

const alojamientosFiltrados = [
    {
        "id": "6868335cd5a2d3821b79ee59",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Cabaña del Bosque",
        "descripcion": "La mejor cabaña con las mejores vistas",
        "precioPorNoche": 45,
        "moneda": "dolar",
        "horarioCheckIn": "16:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. San Martin",
            "altura": "7654",
            "ciudad": {
                "nombre": "Bariloche",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee5c"
                },
                "_id": "6868335cd5a2d3821b79ee5b"
            },
            "latitud": "-41.1335",
            "longitud": "-71.3103",
            "_id": "6868335cd5a2d3821b79ee5a"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Cabaña entre los árboles",
                "path": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/330637218.jpg?k=a296f5b9afd0ea14fb0af08f58381360782709183648ea06aea2b75b49f03b18&o=&hp=1",
                "_id": "6868335cd5a2d3821b79ee5d"
            },
            {
                "descripcion": "Living de la cabaña",
                "path": "https://bariloche.org/wp-content/uploads/2014/11/alojamientodemontana.jpg",
                "_id": "6868335cd5a2d3821b79ee5e"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee64",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Loft céntrico con vista al lago",
        "descripcion": "El mejor loft con vista al lago",
        "precioPorNoche": 47,
        "moneda": "dolar",
        "horarioCheckIn": "13:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. Maradiaga",
            "altura": "7654",
            "ciudad": {
                "nombre": "Bariloche",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee67"
                },
                "_id": "6868335cd5a2d3821b79ee66"
            },
            "latitud": "-41.1335",
            "longitud": "-71.3103",
            "_id": "6868335cd5a2d3821b79ee65"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista desde el loft",
                "path": "https://q-xx.bstatic.com/xdata/images/hotel/max500/474688160.jpg?k=0071a494b26e90d7adefb52d609dc630c9345f2a863d0c80cb545f3ad68818f4&o=",
                "_id": "6868335cd5a2d3821b79ee68"
            },
            {
                "descripcion": "Living de la cabaña",
                "path": "https://bariloche.org/wp-content/uploads/2014/11/alojamientodemontana.jpg",
                "_id": "6868335cd5a2d3821b79ee69"
            }
        ]
    },
    {
        "id": "6868335cd5a2d3821b79ee6f",
        "anfitrion": "68683269d5a2d3821b79ed2f",
        "nombre": "Dúplex con jardín",
        "descripcion": "Un duplex con jardin muy lindo",
        "precioPorNoche": 38,
        "moneda": "dolar",
        "horarioCheckIn": "18:00",
        "horarioCheckOut": "10:00",
        "direccion": {
            "calle": "Av. Maradiaga",
            "altura": "845",
            "ciudad": {
                "nombre": "Bariloche",
                "pais": {
                    "nombre": "Argentina",
                    "_id": "6868335cd5a2d3821b79ee72"
                },
                "_id": "6868335cd5a2d3821b79ee71"
            },
            "latitud": "-41.1335",
            "longitud": "-71.3103",
            "_id": "6868335cd5a2d3821b79ee70"
        },
        "cantHuespedes": 2,
        "caracteristicas": [
            "wifi",
            "estacionamiento",
            "mascotas permitidas"
        ],
        "reservas": [],
        "fotos": [
            {
                "descripcion": "Vista desde afuera",
                "path": "https://http2.mlstatic.com/D_NQ_NP_966701-MLA85222956752_062025-O.webp",
                "_id": "6868335cd5a2d3821b79ee73"
            },
            {
                "descripcion": "Living de la cabaña",
                "path": "https://bariloche.org/wp-content/uploads/2014/11/alojamientodemontana.jpg",
                "_id": "6868335cd5a2d3821b79ee74"
            }
        ]
    }
]