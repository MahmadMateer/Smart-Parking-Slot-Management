import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  LayoutDashboard,
  CarFront,
  Users,
  CalendarDays,
  IndianRupee,
  BarChart3,
  Settings,
  LogOut,
  CheckCircle2,
  Clock,
  ParkingCircle,
  RefreshCw
} from 'lucide-react'

import api from '../services/api'
import { adminLogout } from '../services/adminService'

import './AdminDashboard.css'

function AdminDashboard() {
  const navigate = useNavigate()

  const [dashboard, setDashboard] = useState(null)
  const [slots, setSlots] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch live dashboard data
  const fetchAdminData = async () => {
    try {
      setLoading(true)
      setError('')

      const [dashboardResponse, slotsResponse] = await Promise.all([
        api('/dashboard'),
        api('/slots')
      ])

      setDashboard(dashboardResponse)
      setSlots(slotsResponse.slots || [])

    } catch (err) {
      setError(err.message || 'Unable to load admin dashboard.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAdminData()
  }, [])

  // Admin logout
  const handleLogout = () => {
    adminLogout()
    navigate('/login', { replace: true })
  }

  const totalSlots = dashboard?.totalSlots || 0
  const availableSlots = dashboard?.availableSlots || 0
  const occupiedSlots = dashboard?.occupiedSlots || 0
  const activeBookings = dashboard?.activeBookings || 0

  const occupiedPercentage = totalSlots > 0
    ? Math.round((occupiedSlots / totalSlots) * 100)
    : 0

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <Link to="/" className="admin-logo">
          <ParkingCircle size={30} />
          Park<span>Ease</span>
        </Link>

        <p className="admin-menu-label">ADMIN PANEL</p>

        <nav className="admin-nav">

          <Link to="/admin-dashboard" className="selected">
            <LayoutDashboard /> Dashboard
          </Link>

          <Link to="/admin-parking-slots">
            <CarFront /> Parking Slots
          </Link>

          <Link to="/admin-bookings">
            <CalendarDays /> Bookings
          </Link>

          <Link to="/admin-users">
            <Users /> Users
          </Link>

          <Link to="/admin-reports">
            <BarChart3 /> Reports
          </Link>

          <Link to="/admin-settings">
            <Settings /> Settings
          </Link>

        </nav>

        <button
          type="button"
          className="admin-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} /> Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        <header className="admin-header">

          <div>
            <span>ADMINISTRATION</span>
            <h1>Admin Dashboard</h1>
            <p>Monitor and manage your parking operations.</p>
          </div>

          <div className="admin-profile">

            <div className="admin-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <small>System Admin</small>
            </div>

            <button
              type="button"
              onClick={fetchAdminData}
              title="Refresh dashboard"
              className="admin-refresh-btn"
              disabled={loading}
            >
              <RefreshCw size={18} />
            </button>

          </div>

        </header>

        {loading ? (

          <div className="admin-loading">
            <RefreshCw size={28} />
            <p>Loading dashboard information...</p>
          </div>

        ) : error ? (

          <div className="admin-error">
            <p>{error}</p>

            <button onClick={fetchAdminData}>
              Try Again
            </button>
          </div>

        ) : (

          <>

            {/* Statistics */}
            <section className="admin-stats">

              <div className="admin-stat-card">
                <div className="admin-stat-icon navy">
                  <CarFront />
                </div>

                <p>Total Parking Slots</p>
                <h2>{totalSlots}</h2>
                <small>Registered parking spaces</small>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon green">
                  <CheckCircle2 />
                </div>

                <p>Available Slots</p>
                <h2>{availableSlots}</h2>
                <small>Currently available</small>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon gold">
                  <Clock />
                </div>

                <p>Occupied Slots</p>
                <h2>{occupiedSlots}</h2>
                <small>Currently occupied</small>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon blue">
                  <CalendarDays />
                </div>

                <p>Active Bookings</p>
                <h2>{activeBookings}</h2>
                <small>Current active reservations</small>
              </div>

            </section>

            {/* Revenue Overview */}
            <section className="admin-revenue">

              <div>
                <span>REVENUE OVERVIEW</span>
                <h2>Not Available</h2>
                <p>Payment tracking is not connected yet.</p>
              </div>

              <div className="revenue-icon">
                <IndianRupee size={45} />
              </div>

            </section>

            {/* Parking Overview */}
            <section className="admin-content-card">

              <div className="admin-section-heading">
                <div>
                  <h2>Parking Slot Overview</h2>
                  <p>Live parking space status</p>
                </div>
              </div>

              <div className="slot-overview">

                <div>
                  <span className="slot-dot available-dot"></span>
                  <strong>{availableSlots}</strong>
                  <p>Available</p>
                </div>

                <div>
                  <span className="slot-dot occupied-dot"></span>
                  <strong>{occupiedSlots}</strong>
                  <p>Occupied</p>
                </div>

                <div>
                  <span className="slot-dot total-dot"></span>
                  <strong>{totalSlots}</strong>
                  <p>Total Slots</p>
                </div>

              </div>

              <div className="slot-progress">
                <div
                  style={{ width: `${occupiedPercentage}%` }}
                ></div>
              </div>

              <p className="slot-note">
                {occupiedPercentage}% of parking slots are currently occupied.
              </p>

            </section>

            {/* Live Parking Slots */}
            <section className="admin-content-card">

              <div className="admin-section-heading">
                <div>
                  <h2>Live Parking Slots</h2>
                  <p>Current parking slot availability</p>
                </div>
              </div>

              <div className="admin-booking-table">

                <div className="admin-booking-row table-heading">
                  <span>SLOT NUMBER</span>
                  <span>VEHICLE TYPE</span>
                  <span>STATUS</span>
                </div>

                {slots.map(slot => (

                  <div className="admin-booking-row" key={slot.id}>

                    <strong>{slot.slotNumber}</strong>

                    <span>{slot.vehicleType}</span>

                    <span
                      className={`admin-status ${
                        slot.status === 'AVAILABLE'
                          ? 'completed-status'
                          : 'active-status'
                      }`}
                    >
                      {slot.status}
                    </span>

                  </div>

                ))}

                {slots.length === 0 && (
                  <p>No parking slots found.</p>
                )}

              </div>

            </section>

          </>

        )}

        <footer className="dashboard-footer">
          <p>© 2026 ParkEase. Smart Parking, Simplified.</p>
          <p>Made for a better parking experience.</p>
        </footer>

      </main>

    </div>
  )
}

export default AdminDashboard