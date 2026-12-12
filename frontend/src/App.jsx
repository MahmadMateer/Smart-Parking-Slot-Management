import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Home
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
import AdminUsers from './pages/AdminUsers'
import AdminReports from './pages/AdminReports'
import AdminSettings from './pages/AdminSettings'

// Route Protection
import ProtectedAdminRoute from './components/ProtectedAdminRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Routes */}
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/parking" element={<Parking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-parking-slots" element={<AdminParkingSlots />} />
          <Route path="/admin-bookings" element={<AdminBookings />} />
          <Route path="/admin-users" element={<AdminUsers />} />
          <Route path="/admin-reports" element={<AdminReports />} />
          <Route path="/admin-settings" element={<AdminSettings />} />
        </Route>

        {/* 404 Page */}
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