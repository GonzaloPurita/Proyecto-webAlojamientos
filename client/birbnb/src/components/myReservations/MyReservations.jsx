import "./MyReservations.css"
import { useMisReservasContext } from "../../store/MisReservasContext.jsx"
import { Spinner } from "react-bootstrap"
import PaginacionCarouselHorizontal from "../accommodationSearchScreen/accomodationSearch/PaginacionCarouselHorizontal.jsx"
import ReservationCardHorizontal from "../reservationCard/ReservationCardHorizontal.jsx"

const MyReservations = () => {
  const { reservas, isLoading, obtenerUsuario, currentPage, setCurrentPage, totalDeReservas } = useMisReservasContext()
  const limit = 2;
  

  const indiceDesdeDondeEmpezar = (currentPage - 1) * limit
  const indiceHastaDondeMostrar = indiceDesdeDondeEmpezar + limit
  const reservasPaginadas = reservas.slice(indiceDesdeDondeEmpezar, indiceHastaDondeMostrar)
  
  console.log("----------- DEBUG My Reservations -----------")
  console.log(obtenerUsuario())
  console.log("-----------------------------")
  
  return (
    <div className="my-reservations-container">
      <div className="reservations-image"></div>
      <h3>Mis Reservas</h3>
      <hr className="division-line" />
      <div className="MyReservations-pagination-container">
      {isLoading ? ( // cuando está cargando muestra un spinner
          <div><Spinner /></div>
        ) : reservas.length === 0 ? ( // si no hay reservas muestra un mensaje
          <div style={{ marginLeft: "20px" }}>No se encontraron reservas.</div>
        ) : ( // sino muestra las reservas encontrados
            reservasPaginadas.map((reserva, index) => (
              <ReservationCardHorizontal key={index} reserva={reserva} />
            ))
        )}

        <PaginacionCarouselHorizontal
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          total={totalDeReservas}
          limit={limit}
        />
      </div>
    </div>
  )
}

export default MyReservations