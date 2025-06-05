import { Carousel, Row, Col } from 'antd';
import AccomodationCardHorizontal from '../accommodationCard/AccommodationCardHorizontal.jsx';
import "./AccommodationCarouselHorizontal.css";

const alojamientoPrueba1 = 
{
    "id": "682a49b21783e54a67a59257",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
    "nombre": "casa de facu",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": 300,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Balcarce",
        "altura": "1234",
        "ciudad": {
            "nombre": "Marcos Paz",
            "pais": {
                "nombre": "Argentina",
                "_id": "682a49b21783e54a67a5925a"
            },
            "_id": "682a49b21783e54a67a59259"
        },
        "_id": "682a49b21783e54a67a59258"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "mascotas permitidas"
    ],
    "reservas": [],
    "fotos": [
        {
            "descripcion": "foto de leo",
            "path": "/imagenes de alojamiento/alojamiento.png",
            "_id": "682a49b21783e54a67a5925b"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a49b21783e54a67a5925c"
        }
    ]
}
const alojamientoPrueba2 = 
{
    "id": "682a468ddebb4ee7b58ffadb",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
    "nombre": "Cabaña en el Bosque",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": 150,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Camino del Lago",
        "altura": "1234",
        "ciudad": {
            "nombre": "Villa La Angostura",
            "pais": {
                "nombre": "Argentina",
                "_id": "682a501cf70551b2f9498b9a"
            },
            "_id": "682a501cf70551b2f9498b9b"
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453",
        "_id": "682a501cf70551b2f9498b9c"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "piscina"
    ],
    "reservas": [
        {
            "_id": "682a501bf70551b2f9498b8e",
            "huespedReservador": "682a4b311783e54a67a5926c",
            "alojamiento": "682a468ddebb4ee7b58ffadb",
            "rangoFechas": {
                "fechaInicio": "2025-05-03T10:00:00.000Z",
                "fechaFin": "2025-06-03T10:00:00.000Z",
                "_id": "682a501bf70551b2f9498b8f"
            },
            "cantHuespedes": 3,
            "estado": "pendiente",
            "precioPorNoche": 150,
            "fechaAlta": "2025-05-18T21:24:43.986Z",
            "createdAt": "2025-05-18T21:24:43.994Z",
            "updatedAt": "2025-05-18T21:24:43.994Z",
            "__v": 0
        }
    ],
    "fotos": [
        {
            "descripcion": "Vista exterior de la cabaña",
            "path": "/imagenes de alojamiento/alojamiento.png",
            "_id": "682a501cf70551b2f9498b9d"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a501cf70551b2f9498b9e"
        }
    ]
}
const alojamientoPrueba3 = {
  "id": "683b01a11783e54a67a59301",
  "anfitrion": {
    "_id": "682a48c11783e54a67a59253",
    "__v": 0,
    "email": "facundo@gmail.com",
    "nombre": "facundo",
    "tipo": "anfitrion"
  },
  "nombre": "Casa del Lago",
  "descripcion": "Casa con vista al lago y acceso privado a la playa.",
  "precioPorNoche": 220,
  "moneda": "dolar",
  "horarioCheckIn": "15:00",
  "horarioCheckOut": "11:00",
  "direccion": {
    "calle": "Lago Escondido",
    "altura": "345",
    "ciudad": {
      "nombre": "Bariloche",
      "pais": {
        "nombre": "Argentina",
        "_id": "683b01a11783e54a67a59309"
      },
      "_id": "683b01a11783e54a67a59308"
    },
    "_id": "683b01a11783e54a67a59307"
  },
  "cantHuespedes": 5,
  "caracteristicas": ["estacionamiento", "mascotas permitidas"],
  "reservas": [],
  "fotos": [
    {
      "descripcion": "Vista al lago",
      "path": "/imagenes de alojamiento/alojamiento.png",
      "_id": "683b01a11783e54a67a5930a"
    }
  ]
};
const alojamientoPrueba4 = {
  "id": "683b01b11783e54a67a59302",
  "anfitrion": {
    "_id": "682a48c11783e54a67a59253",
    "__v": 0,
    "email": "facundo@gmail.com",
    "nombre": "facundo",
    "tipo": "anfitrion"
  },
  "nombre": "Domo en la Montaña",
  "descripcion": "Domo ecológico en el bosque con vistas increíbles.",
  "precioPorNoche": 180,
  "moneda": "dolar",
  "horarioCheckIn": "13:00",
  "horarioCheckOut": "11:00",
  "direccion": {
    "calle": "Ruta 7",
    "altura": "789",
    "ciudad": {
      "nombre": "El Bolsón",
      "pais": {
        "nombre": "Argentina",
        "_id": "683b01b11783e54a67a59309"
      },
      "_id": "683b01b11783e54a67a59308"
    },
    "_id": "683b01b11783e54a67a59307"
  },
  "cantHuespedes": 2,
  "caracteristicas": ["estacionamiento", "piscina"],
  "reservas": [],
  "fotos": [
    {
      "descripcion": "Domo en el bosque",
      "path": "/imagenes de alojamiento/alojamiento.png",
      "_id": "683b01b11783e54a67a5930a"
    }
  ]
};
const alojamientoPrueba5 = {
  "id": "683b01c11783e54a67a59303",
  "anfitrion": {
    "_id": "682a48c11783e54a67a59253",
    "__v": 0,
    "email": "facundo@gmail.com",
    "nombre": "facundo",
    "tipo": "anfitrion"
  },
  "nombre": "Casa Rural en Mendoza",
  "descripcion": "Amplia casa rural con viñedos alrededor.",
  "precioPorNoche": 250,
  "moneda": "dolar",
  "horarioCheckIn": "12:00",
  "horarioCheckOut": "10:00",
  "direccion": {
    "calle": "Ruta del Vino",
    "altura": "1000",
    "ciudad": {
      "nombre": "Luján de Cuyo",
      "pais": {
        "nombre": "Argentina",
        "_id": "683b01c11783e54a67a59309"
      },
      "_id": "683b01c11783e54a67a59308"
    },
    "_id": "683b01c11783e54a67a59307"
  },
  "cantHuespedes": 6,
  "caracteristicas": ["wifi", "piscina", "estacionamiento", "mascotas permitidas"],
  "reservas": [],
  "fotos": [
    {
      "descripcion": "Viñedos al atardecer",
      "path": "/imagenes de alojamiento/alojamiento.png",
      "_id": "683b01c11783e54a67a5930a"
    }
  ]
};
const alojamientoPrueba6 = {
  "id": "683b01d11783e54a67a59304",
  "anfitrion": {
    "_id": "682a48c11783e54a67a59253",
    "__v": 0,
    "email": "facundo@gmail.com",
    "nombre": "facundo",
    "tipo": "anfitrion"
  },
  "nombre": "Tiny House Patagónica",
  "descripcion": "Casa pequeña y moderna en el corazón de la Patagonia.",
  "precioPorNoche": 120,
  "moneda": "dolar",
  "horarioCheckIn": "14:00",
  "horarioCheckOut": "11:00",
  "direccion": {
    "calle": "Sendero Sur",
    "altura": "50",
    "ciudad": {
      "nombre": "Esquel",
      "pais": {
        "nombre": "Argentina",
        "_id": "683b01d11783e54a67a59309"
      },
      "_id": "683b01d11783e54a67a59308"
    },
    "_id": "683b01d11783e54a67a59307"
  },
  "cantHuespedes": 2,
  "caracteristicas": ["wifi", "piscina", "estacionamiento", "mascotas permitidas"],
  "reservas": [],
  "fotos": [
    {
      "descripcion": "Tiny house desde el exterior",
      "path": "/imagenes de alojamiento/alojamiento.png",
      "_id": "683b01d11783e54a67a5930a"
    }
  ]
};
const alojamientoPrueba7 = {
  "id": "683b01e11783e54a67a59305",
  "anfitrion": {
    "_id": "682a48c11783e54a67a59253",
    "__v": 0,
    "email": "facundo@gmail.com",
    "nombre": "facundo",
    "tipo": "anfitrion"
  },
  "nombre": "Glamping Andino",
  "descripcion": "Experiencia de glamping con todo el confort bajo las estrellas.",
  "precioPorNoche": 200,
  "moneda": "dolar",
  "horarioCheckIn": "16:00",
  "horarioCheckOut": "12:00",
  "direccion": {
    "calle": "Cerro Alto",
    "altura": "321",
    "ciudad": {
      "nombre": "San Martín de los Andes",
      "pais": {
        "nombre": "Argentina",
        "_id": "683b01e11783e54a67a59309"
      },
      "_id": "683b01e11783e54a67a59308"
    },
    "_id": "683b01e11783e54a67a59307"
  },
  "cantHuespedes": 3,
  "caracteristicas": ["wifi", "mascotas permitidas"],
  "reservas": [],
  "fotos": [
    {
      "descripcion": "Tienda glamping en la montaña",
      "path": "/imagenes de alojamiento/alojamiento.png",
      "_id": "683b01e11783e54a67a5930a"
    }
  ]
};
const alojamientoPrueba8 = {
  "id": "683b01f11783e54a67a59306",
  "anfitrion": {
    "_id": "682a48c11783e54a67a59253",
    "__v": 0,
    "email": "facundo@gmail.com",
    "nombre": "facundo",
    "tipo": "anfitrion"
  },
  "nombre": "Refugio en el Cerro",
  "descripcion": "Refugio de montaña ideal para aventureros y senderistas.",
  "precioPorNoche": 90,
  "moneda": "dolar",
  "horarioCheckIn": "17:00",
  "horarioCheckOut": "09:00",
  "direccion": {
    "calle": "Cerro Catedral",
    "altura": "10",
    "ciudad": {
      "nombre": "Bariloche",
      "pais": {
        "nombre": "Argentina",
        "_id": "683b01f11783e54a67a59309"
      },
      "_id": "683b01f11783e54a67a59308"
    },
    "_id": "683b01f11783e54a67a59307"
  },
  "cantHuespedes": 6,
  "caracteristicas": ["mascotas permitidas"],
  "reservas": [],
  "fotos": [
    {
      "descripcion": "Refugio con vista nevada",
      "path": "/imagenes de alojamiento/alojamiento.png",
      "_id": "683b01f11783e54a67a5930a"
    }
  ]
};

const alojamientos = []
alojamientos.push(alojamientoPrueba1);
alojamientos.push(alojamientoPrueba2);
alojamientos.push(alojamientoPrueba3);
alojamientos.push(alojamientoPrueba4);
alojamientos.push(alojamientoPrueba5);
alojamientos.push(alojamientoPrueba6);
alojamientos.push(alojamientoPrueba7);
alojamientos.push(alojamientoPrueba8);

const slides = [];
for (let i = 0; i < alojamientos.length; i += 4) {
  slides.push(alojamientos.slice(i, i + 4));
}

function AccommodationCarouselHorizontal() {
    return (
      <div className="accommodations-carouselHorizontal">
        <Carousel>
          {slides.map((grupo, index) => (
            <div className="accomodationHorizontal-column-container" key={index}>
              <div className="accommodationHorizontal-column">
                {grupo.map((alojamiento, idx) => (
                  <div key={idx} className="accommodation-item">
                    <AccomodationCardHorizontal alojamiento={alojamiento} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Carousel>
      </div>
  )
}

export default AccommodationCarouselHorizontal