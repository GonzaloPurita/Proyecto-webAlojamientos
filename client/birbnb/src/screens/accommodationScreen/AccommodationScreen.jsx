import "./AccommodationScreen.css"
import { useParams } from "react-router-dom"
import AccommodationSearchBar from "../../components/accommodationSearchBar/AccommodationSearchBar.jsx"
import AccommodationView from "../../components/accommodationView/AccommodationView.jsx"

function AccommodationScreen(){
    // const {id} = useParams()
  return (
    <div className="accommodation-screen">
    <AccommodationSearchBar/>
    <AccommodationView /> {/*id = {id}*/}
    </div>
  )
}

export default AccommodationScreen