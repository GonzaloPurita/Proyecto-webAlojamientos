import AccomodationSearch from "./accomodationSearch/AccomodationSearch.jsx";
import AccommodationSearchBar from "../accommodationSearchBar/AccommodationSearchBar.jsx"
import "./AccomodationSearchScreen.css"

function AccomodationSearchScreen() {
  return (
    <div className="accomodation-search-screen">
      <AccommodationSearchBar/>
      <AccomodationSearch />
    </div>
  );
}

export default AccomodationSearchScreen