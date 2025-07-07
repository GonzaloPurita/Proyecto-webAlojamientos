import "./MyAccommodations.css"
import AccommodationCarouselHorizontal from "../accommodationCarousel/AccommodationCarouselHorizontal.jsx"
import { useMisAlojamientosContext } from "../../store/MisAlojamientosContext.jsx"
import { Spinner } from "react-bootstrap";
import PaginacionCarouselHorizontal from "../accommodationSearchScreen/accomodationSearch/PaginacionCarouselHorizontal.jsx";
import LoadingWrapper from "../loadingWrapper/LoadingWrapper.jsx";
import ListaSkeleton from "../loadingWrapper/AccommodationSkeleton.jsx";

const MyAccommodations = () => {
  const { alojamientos, isLoading, currentPage, setCurrentPage, totalDeAlojamientos } = useMisAlojamientosContext();
  
  const limit = 4;
  
  const indiceDesdeDondeEmpezar = (currentPage - 1) * limit;
  const indiceHastaDondeMostrar = indiceDesdeDondeEmpezar + limit;
  const alojamientosPaginados = alojamientos.slice(indiceDesdeDondeEmpezar, indiceHastaDondeMostrar);

  return (
    <div className="my-accommodations-container">
      <div className="accommodation-image"></div>
      <div className="my-accommodations-results-container">
        <h3>Mis Alojamientos</h3>
        <hr className="division-line" />
        <div className="MyAccomodation-pagination-container">
        {isLoading ? ( // cuando está cargando muestra un spinner
            <div><LoadingWrapper mensaje="Cargango alojamientos..."/></div>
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
    </div>
  )
}

export default MyAccommodations
