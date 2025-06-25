import './App.css'
import { Route, Routes } from 'react-router'
import { BrowserRouter } from 'react-router'
import HomeScreen from "./components/homeScreen/HomeScreen.jsx"
import AccomodationSearchScreen from "./components/accommodationSearchScreen/AccomodationSearchScreen.jsx"
import MyAccomodations from "./components/myAccomodations/MyAccommodations.jsx"
import Layout from "./components/layout/Layout.jsx"
import AccomodationScreen from "./screens/accommodationScreen/AccommodationScreen.jsx"
import BookingScreen from './screens/bookingScreen/BookingScreen.jsx'
import MyNotifications from './components/myNotifications/MyNotifications.jsx'
import AuthView from './components/auth/AuthView.jsx'
import RegisterView from './components/registerView/RegisterView.jsx'
import { FiltrosProvider } from "./store/FiltrosContext.jsx"
import { MisReservasProvider } from "./store/MisReservasContext.jsx"

function App() {
  return (
    <FiltrosProvider>
      <MisReservasProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/auth/login' element={<AuthView />} />
            <Route path='/auth/register' element={<RegisterView />} />
            <Route path='/' element={<Layout />}>
            <Route index element={<HomeScreen />} />
            <Route path='/accommodationSearch' element={<AccomodationSearchScreen />} />
            {/*<Route path='/accomodationSearch/title/booking'/>*/}
            {/* TODO: Implementar ruta dinamica para alojamiento */}
            <Route path='/accommodation/:682a49b21783e54a67a59257' element={<AccomodationScreen />} />
            <Route path='/myAccommodations' element={<MyAccomodations />} />
            <Route path='/booking/:682a49b21783e54a67a59257' element={<BookingScreen />} />
            <Route path='/notifications' element={<MyNotifications />} />
            
            {/*<Route path='/myBookings' element={<Bookings />} />*/}
            </Route>
          </Routes>
        </BrowserRouter>
      </MisReservasProvider>
    </FiltrosProvider>
  )
}

export default App