import "./AccommodationScreen.css"
import { useParams } from "react-router-dom"
import AccommodationSearchBar from "../../components/accommodationSearchBar/AccommodationSearchBar.jsx"
import AccommodationView from "../../components/accommodationView/AccommodationView.jsx"

function AccommodationScreen() {
  const { id } = useParams();
  console.log("Alojamiento",id)
  return (
    <div className="accommodation-screen">
      <div className="accomodation-search-screen">
        <div className="filtered-search-component"></div>
        <hr className="division-line" />
      </div>
      <AccommodationView id={id} />
    </div>
  )
}

export default AccommodationScreen