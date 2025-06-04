import './App.css'
import { Route, Routes } from 'react-router'
import { BrowserRouter } from 'react-router'
import HomeScreen from "./components/homeScreen/HomeScreen.jsx"
import AccomodationSearchScreen from "./components/accommodationSearchScreen/AccomodationSearchScreen.jsx"
import Bookings from "./components/bookings/Bookings.jsx"
import MyAccomodations from "./components/myAccomodations/MyAccomodations.jsx"
import Layout from "./components/layout/Layout.jsx"

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<HomeScreen />} />
            <Route path='/accommodationSearch' element={<AccomodationSearchScreen />} />
            {/*<Route path='/accomodationSearch/title/booking'/>*/}
            {/* TODO: Implementar ruta dinamica para alojamiento */}
            {/* <Route path='/accomodation/:title' element={<HomeScreen />}/> */}
            <Route path='/myAccommodations' element={<MyAccomodations />} />
            <Route path='/bookings' element={<Bookings />} />
          </Route>
        </Routes>
      </BrowserRouter>
  )
}

export default App
