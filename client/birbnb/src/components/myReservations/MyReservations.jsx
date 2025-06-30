import "./MyReservations.css"
import AccommodationCarouselHorizontal from "../accommodationCarousel/AccommodationCarouselHorizontal.jsx"
import { useMisReservasContext } from "../../store/MisReservasContext.jsx"
import { Spinner } from "react-bootstrap"
import PaginacionCarouselHorizontal from "../accommodationSearchScreen/accomodationSearch/PaginacionCarouselHorizontal.jsx"

const MyReservations = () => {
  const { alojamientos, isLoading, currentPage, setCurrentPage, totalDeAlojamientos } = useMisReservasContext()
  
  const limit = 2;
  
  const indiceDesdeDondeEmpezar = (currentPage - 1) * limit
  const indiceHastaDondeMostrar = indiceDesdeDondeEmpezar + limit
  const alojamientosPaginados = alojamientos.slice(indiceDesdeDondeEmpezar, indiceHastaDondeMostrar)

  return (
    <div className="my-reservations-container">
      <div className="reservations-image"></div>
      <h3>Mis Reservas</h3>
      <hr className="division-line" />
      <div className="MyReservations-pagination-container">
      {isLoading ? ( // cuando está cargando muestra un spinner
          <div><Spinner /></div>
        ) : alojamientos.length === 0 ? ( // si no hay alojamientos muestra un mensaje
          <div style={{ marginLeft: "20px" }}>No se encontraron reservas.</div>
        ) : ( // sino muestra los alojamientos encontrados
          <AccommodationCarouselHorizontal alojamientos={alojamientosPaginados} />
        )}

        <PaginacionCarouselHorizontal
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          total={totalDeAlojamientos}
          limit={limit}
        />
      </div>
    </div>
  )
}

export default MyReservations