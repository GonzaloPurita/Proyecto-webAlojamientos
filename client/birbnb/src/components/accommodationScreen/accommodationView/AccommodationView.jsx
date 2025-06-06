import "./AccommodationView.css"
import Accommodationcarousel from "../../accommodationCarousel/AccomodationCarousel.jsx"
import alojamientos from "../../../mocks/alojamientos.js"
import AccommodationCharasteristics from "../../accommodationCharacteristics/AccommodationCharasteristics.jsx"
import AccommodationGalleryImages from "./accommodationGalleryImages/AccommodationGalleryImages.jsx"
import AccommodationBookingBoton from "./accommodationBookingBoton/AccommodationBookingBoton.jsx"

function AccommodationView({ id }) {
    const alojamiento = alojamientos[0] //hasta implementar los ids
    return (
        <div className="accommodation-screen">
                <h2>{alojamiento.nombre}</h2>
            <div className="accommodation-main">
                <div className="accommodation-left">
                    <AccommodationGalleryImages fotos={alojamiento.fotos}/>
                    <div className="description">
                        <h3>Descripcion</h3>
                        <p>{alojamiento.descripcion}</p>
                    </div>
                </div>
                <div className="accommodation-right">
                    <AccommodationBookingBoton alojamiento={alojamiento}/>
                    <div className="charasteristics-box">
                        <h4>Características</h4>
                        <AccommodationCharasteristics caracteristicas={alojamiento.caracteristicas} />
                    </div>
                </div>
            </div>
            <Accommodationcarousel title="busquedas con tus mismos intereses" />
        </div>
    )
}

export default AccommodationView