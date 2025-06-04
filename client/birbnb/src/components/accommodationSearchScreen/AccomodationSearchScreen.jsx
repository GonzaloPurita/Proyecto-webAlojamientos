import FilteredSearch from "../homeSearch/filteredSearch/FilteredSearch";
import AccomodationSearch from "./accomodationSearch/AccomodationSearch.jsx";
import "./AccomodationSearchScreen.css"

function AccomodationSearchScreen() {
  return (
    <>
      <div className="accomodation-search-screen">

        <div className="filtered-search-component">
          <div className="filtered-search">
            <FilteredSearch />
          </div>
        </div>

        <hr className="division-line" />
        
        <AccomodationSearch/>

      </div>
    </>
  );
}

export default AccomodationSearchScreen