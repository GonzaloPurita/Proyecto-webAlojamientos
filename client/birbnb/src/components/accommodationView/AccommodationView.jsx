import "./AccommodationView.css"
import Accommodationcarousel from "../accommodationCarousel/AccomodationCarousel.jsx"
import alojamientos from "../../mocks/alojamientos.js"
import AccommodationCharasteristics from "../accommodationCharacteristics/AccommodationCharasteristics.jsx"
import AccommodationGalleryImages from "./accommodationGalleryImages/AccommodationGalleryImages.jsx"
import AccommodationBookingBoton from "./accommodationBookingBoton/AccommodationBookingBoton.jsx"
import { FaMapMarkerAlt } from "react-icons/fa"
import { getAllAccommodations } from '../../services/accommodationServices.js';
import { useEffect, useState } from "react";

function AccommodationView({ id }) {
    const [alojamiento, setAlojamiento] = useState(null);
    const alojamientoMock = alojamientos[0];

    useEffect(() => {
        async function fetchAlojamiento() {
            const data = await getAllAccommodations({ id: id });
            console.log("Alojamiento data:", data);
            console.log("id: ", id);
            console.log("id posta: ", data.id);
            setAlojamiento(data);
        }
        fetchAlojamiento();
    }, [id]);

    if (!alojamiento) {
        return <div>Cargando...</div>;
    }
    //const alojamiento = alojamientos[0]
    // const alojamiento = await getAllAccommodations({id: id});
    // const { nombre, descripcion, direccion, caracteristicas, fotos } = alojamiento;

    return (
        <div className="accommodation-screen">
            <div className="acommodation-view-fistInfo">
                <h2>{alojamientoMock.nombre}</h2>
                <div className="accommodation-view-location">
                    <h5> <span> <FaMapMarkerAlt /> </span> {alojamientoMock.direccion.calle} {alojamientoMock.direccion.altura}, {alojamientoMock.direccion.ciudad.nombre}</h5>
                </div>
            </div>
            <div className="accommodation-main">
                <div className="accommodation-left">
                    <AccommodationGalleryImages fotos={alojamientoMock.fotos}/>
                    <div className="accommodation-description">
                        <h3>Descripcion</h3>
                        <p>{alojamientoMock.descripcion}</p>
                    </div>
                </div>
                <div className="accommodation-right">
                    <AccommodationBookingBoton alojamiento={alojamientoMock}/>
                    <div className="charasteristics-box">
                        <h4>Características</h4>
                        <AccommodationCharasteristics caracteristicas={alojamientoMock.caracteristicas} />
                    </div>
                </div>
            </div>
            <Accommodationcarousel title="Búsquedas con tus mismos intereses" />
        </div>
    )
}

export default AccommodationView