import "./AccommodationView.css"
import Accommodationcarousel from "../../accommodationCarousel/AccomodationCarousel.jsx"
import alojamientos from "../../../mocks/alojamientos.js"
import AccommodationCharasteristics from "../../accommodationCharacteristics/AccommodationCharasteristics.jsx"
import AccommodationGalleryImages from "./accommodationGalleryImages/AccommodationGalleryImages.jsx"
import AccommodationBookingBoton from "./accommodationBookingBoton/AccommodationBookingBoton.jsx"
import { FaMapMarkerAlt } from "react-icons/fa"

function AccommodationView({ id }) {
    const alojamiento = alojamientos[0] //hasta implementar los ids
    const { nombre, descripcion, direccion, caracteristicas, fotos } = alojamiento;

    return (
        <div className="accommodation-screen">
            <div className="acommodation-view-fistInfo">
                <h2>{nombre}</h2>
                <div className="accommodation-view-location">
                    <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
                </div>
            </div>
            <div className="accommodation-main">
                <div className="accommodation-left">
                    <AccommodationGalleryImages fotos={fotos}/>
                    <div className="accommodation-description">
                        <h3>Descripcion</h3>
                        <p>{descripcion}</p>
                    </div>
                </div>
                <div className="accommodation-right">
                    <AccommodationBookingBoton alojamiento={alojamiento}/>
                    <div className="charasteristics-box">
                        <h4>Características</h4>
                        <AccommodationCharasteristics caracteristicas={caracteristicas} />
                    </div>
                </div>
            </div>
            <Accommodationcarousel title="Búsquedas con tus mismos intereses" />
        </div>
    )
}

export default AccommodationView