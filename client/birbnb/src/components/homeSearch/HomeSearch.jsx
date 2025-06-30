import "./HomeSearch.css"
import FilteredSearch from "./filteredSearch/FilteredSearch"

function HomeSearch() {
    
    return (
        <div className="home-search-container">
            <h2 className="home-search-phrase">
                Finde en la costa, escapada al campo... encontrá tu lugar en cualquier rincón del mundo.
            </h2>
            <FilteredSearch/>
        </div> 
    )
}

export default HomeSearch