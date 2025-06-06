import FilteredSearch from "../homeSearch/filteredSearch/FilteredSearch";
import "./AccommodationSearchBar.css"

function AccommodationSearchBar() {
  return (
    <div className="accomodation-search-screen">
      <div className="filtered-search-component">
        <div className="filtered-search">
          <FilteredSearch />
        </div>
      </div>
      <hr className="division-line" />
    </div>
  );
}

export default AccommodationSearchBar