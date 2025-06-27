import './App.css'
import { Route, Routes } from 'react-router'
import { BrowserRouter } from 'react-router'
import HomeScreen from "./components/homeScreen/HomeScreen.jsx"
import AccomodationSearchScreen from "./components/accommodationSearchScreen/AccomodationSearchScreen.jsx"
import MyAccommodations from "./components/myAccomodations/MyAccommodations.jsx"
import Layout from "./components/layout/Layout.jsx"
import AccomodationScreen from "./screens/accommodationScreen/AccommodationScreen.jsx"
import BookingScreen from './screens/bookingScreen/BookingScreen.jsx'
import MyNotifications from './components/myNotifications/MyNotifications.jsx'
import AuthView from './components/auth/AuthView.jsx'
import RegisterView from './components/registerView/RegisterView.jsx'
import { FiltrosProvider } from "./store/FiltrosContext.jsx"
import { MisReservasProvider } from "./store/MisReservasContext.jsx"
import { MisAlojamientosProvider } from "./store/MisAlojamientosContext.jsx"
import MyReservations from './components/myReservations/MyReservations.jsx'

function App() {
  return (
    <FiltrosProvider>
      <MisAlojamientosProvider>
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
              <Route path='/booking/:682a49b21783e54a67a59257' element={<BookingScreen />} />
              <Route path='/myAccommodations' element={<MyAccommodations />} />
              <Route path='/myReservations' element={<MyReservations />} />
              <Route path='/notifications' element={<MyNotifications />} />
              
              {/*<Route path='/myBookings' element={<Bookings />} />*/}
              </Route>
            </Routes>
          </BrowserRouter>
        </MisReservasProvider>
      </MisAlojamientosProvider>
    </FiltrosProvider>
  )
}

export default App