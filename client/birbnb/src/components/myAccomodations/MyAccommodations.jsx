import "./MyAccommodations.css"
import AccommodationCarouselHorizontal from "../accommodationCarousel/AccommodationCarouselHorizontal.jsx"
import { useMisAlojamientosContext } from "../../store/MisAlojamientosContext.jsx"
import { Spinner } from "react-bootstrap";
import PaginacionCarouselHorizontal from "../accommodationSearchScreen/accomodationSearch/PaginacionCarouselHorizontal.jsx";

const MyAccommodations = () => {
  const { alojamientos, isLoading, currentPage, setCurrentPage, totalDeAlojamientos, contextId } = useMisAlojamientosContext();
  
  // Debug: Agreguemos logs para ver qué está pasando
  console.log('MyAccommodations - contextId:', contextId);
  console.log('MyAccommodations - alojamientos:', alojamientos);
  console.log('MyAccommodations - totalDeAlojamientos:', totalDeAlojamientos);
  
  const limit = 2;
  
  const indiceDesdeDondeEmpezar = (currentPage - 1) * limit;
  const indiceHastaDondeMostrar = indiceDesdeDondeEmpezar + limit;
  const alojamientosPaginados = alojamientos.slice(indiceDesdeDondeEmpezar, indiceHastaDondeMostrar);

  return (
    <div className="my-accommodations-container">
      <div className="accommodation-image"></div>
      <h3>Mis Alojamientos</h3>
      <hr className="division-line" />
      <div className="MyAccomodation-pagination-container">
      {isLoading ? ( // cuando está cargando muestra un spinner
          <div><Spinner /></div>
        ) : alojamientos.length === 0 ? ( // si no hay alojamientos muestra un mensaje
          <div style={{ marginLeft: "20px" }}>No se encontraron alojamientos.</div>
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

export default MyAccommodations
