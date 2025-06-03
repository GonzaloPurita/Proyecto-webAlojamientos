import FilteredSearch from '../homeSearch/filteredSearch/FilteredSearch.jsx';
import HomeSearch from '../homeSearch/HomeSearch.jsx';
import AccomodationCarousel from '../accommodationCarousel/AccomodationCarousel.jsx'

function HomeScreen() {
  return (
    <>
      <HomeSearch/>
      {/* Destinos populares */}
      <AccomodationCarousel/> 
      {/* Escapadas de fin de semana */}
      {/* <AccomodationCarousel/>  */}
    </>
  )
}

export default HomeScreen