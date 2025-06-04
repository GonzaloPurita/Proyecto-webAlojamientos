import FilteredSearch from "../homeSearch/filteredSearch/FilteredSearch.jsx";
import "./HomeScreen.css";
import HomeSearch from "../homeSearch/HomeSearch.jsx";
import AccomodationCarousel from "../accommodationCarousel/AccomodationCarousel.jsx";
import Footer from "../footer/Footer.jsx";

function HomeScreen() {
  return (
    <>
      <div className="home-screen">
        <HomeSearch />
        <div>
          {/* Destinos populares */}
          <AccomodationCarousel />
          {/* Escapadas de fin de semana */}
          <AccomodationCarousel />
        </div>
      </div>
    </>
  );
}

export default HomeScreen;
