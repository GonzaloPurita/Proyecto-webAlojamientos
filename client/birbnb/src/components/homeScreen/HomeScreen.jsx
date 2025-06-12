import "./HomeScreen.css";
import HomeSearch from "../homeSearch/HomeSearch.jsx";
import AccomodationCarousel from "../accommodationCarousel/AccomodationCarousel.jsx";

function HomeScreen() {
  return (
    <>
      <div className="home-screen">
          <HomeSearch />
          <AccomodationCarousel title="Destinos populares"/>
          <AccomodationCarousel title="Escapadas de fin de semana"/>
      </div>
    </>
  )
}

export default HomeScreen;
