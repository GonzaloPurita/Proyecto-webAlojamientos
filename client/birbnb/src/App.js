import './App.css'
import { Route, Routes } from 'react-router'
import { BrowserRouter } from 'react-router'
import HomeScreen from "./components/homeScreen/HomeScreen.jsx"
import AccomodationSearchScreen from "./components/accommodationSearchScreen/AccomodationSearchScreen.jsx"
import MyAccomodations from "./components/myAccomodations/MyAccomodations.jsx"
import Layout from "./components/layout/Layout.jsx"
import AccomodationScreen from "./screens/accommodationScreen/AccommodationScreen.jsx"
import BookingScreen from './screens/bookingScreen/BookingScreen.jsx'
import MyNotifications from './components/myNotifications/MyNotifications.jsx'
import AuthView from './components/auth/AuthView.jsx'
import RegisterView from './components/registerView/RegisterView.jsx'
import { NotificationProvider } from './context/contextNotifications/NotificationContext.jsx'
import { AuthProvider } from './context/authContext/AuthContext.jsx'

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/auth/login' element={<AuthView />} />
            <Route path='/auth/register' element={<RegisterView />} />
            <Route path='/' element={<Layout />}>
              <Route index element={<HomeScreen />} />
              <Route path='/accommodationSearch' element={<AccomodationSearchScreen />} />
              <Route path='/accommodation' element={<AccomodationScreen />} />
              <Route path='/myAccommodations' element={<MyAccomodations />} />
              <Route path='/booking' element={<BookingScreen />} />
              <Route path='/notifications' element={<MyNotifications />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App