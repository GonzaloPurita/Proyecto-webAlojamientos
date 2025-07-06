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
import OffersOfSeason from './components/seasonalOffers/OffersOfSeason.jsx'
import {AuthProvider} from './context/authContext/AuthContext.jsx'
import { NotificationProvider } from './context/contextNotifications/NotificationContext.jsx'
import HelpScreen from './screens/helpScreen/HelpScreen.jsx'
import PublishAccommodations from './components/publishAccommodation/PublishAccommodations.jsx'

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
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
                  <Route path='/help' element={<HelpScreen />} />
                  <Route path='/accommodation/:id' element={<AccomodationScreen />} />
                  <Route path='/booking/:id' element={<BookingScreen />} />
                  <Route path='/myAccommodations' element={<MyAccommodations />} />
                  <Route path='/publishAccommodations' element={<PublishAccommodations />} />
                  <Route path='/myReservations' element={<MyReservations />} />
                  <Route path='/notifications' element={<MyNotifications />} />
                  <Route path='/seasonalOffers' element={<OffersOfSeason />} />
                  </Route>
                </Routes>
              </BrowserRouter>
            </MisReservasProvider>
          </MisAlojamientosProvider>
        </FiltrosProvider>
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App