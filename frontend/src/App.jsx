import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Main Pages
import Home from './Home'

// Authentication
import Login from './pages/Login'
import Register from './pages/Register'

// User Pages
import UserDashboard from './pages/UserDashboard'
import Parking from './pages/Parking'
import MyBookings from './pages/MyBookings'
import Payments from './pages/Payments'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

// Admin Pages
import AdminDashboard from './pages/AdminDashboard'
import AdminParkingSlots from './pages/AdminParkingSlots'
import AdminBookings from './pages/AdminBookings'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Dashboard */}
        <Route path="/user-dashboard" element={<UserDashboard />} />

        {/* User Features */}
        <Route path="/parking" element={<Parking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        {/* Admin Dashboard */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* Admin Management Pages */}
        <Route
          path="/admin-parking-slots"
          element={<AdminParkingSlots />}
        />

        <Route
          path="/admin-bookings"
          element={<AdminBookings />}
        />

        {/* Page Not Found */}
        <Route
          path="*"
          element={
            <div style={{ padding: '50px', textAlign: 'center' }}>
              <h1>404 - Page Not Found</h1>
              <a href="/">Return to Home</a>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App