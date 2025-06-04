import "./AccomodationSearch.css";
import { Slider, Input } from "antd";
import PopularFilters from "./popularFilters/popularFilters.jsx"
import { Pagination } from "antd";
import AccommodationCarouselHorizontal from "../../accommodationCarousel/AccommodationCarouselHorizontal.jsx"

function AccomodationSearch() {
  return (
    <>
      <div className="accomodation-search-container">
        <aside className="filters-container">
          <h3>Filtrar por</h3>
          <hr className="division-filter-line" />
          <div>
            <h4>Tu presupuesto (por noche)</h4>
            <h5>$220.000 - $600.000 +</h5>
            <Slider
              range
              draggableTrack
              defaultValue={[100, 400]}
              min={0}
              max={1000}
              step={10}
            />
          </div>
          <hr className="division-filter-line" />
          <div>
            <h4>Filtros Populares</h4>
            <PopularFilters/>
          </div>
          <hr className="division-filter-line" />
          <div>
            <h4>Ubicacion</h4>
            <Input></Input>
            <Input></Input>
          </div>
        </aside>
        <div className="accomodation-search-results-container">
          <div class="sort-button">
            <span class="icon">⬍</span>
            <span class="text">Ordenar por: Favoritos para grupos</span>
            <span class="dropdown-icon">⮟</span>
          </div>
          <h4>Mas de 300...</h4>
          <div>
            <AccommodationCarouselHorizontal/>
            <Pagination/>
          </div>
        </div>
      </div>
    </>
  );
}
export default AccomodationSearch;
