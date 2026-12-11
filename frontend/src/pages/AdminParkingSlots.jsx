import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  LayoutDashboard,
  Car,
  Users,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  Search,
  MapPin,
  RefreshCw
} from 'lucide-react'

import { getParkingSlots } from '../services/parkingService'
import { adminLogout } from '../services/adminService'

import './AdminParkingSlots.css'

function AdminParkingSlots() {
  const navigate = useNavigate()

  const [slots, setSlots] = useState([])
  const [search, setSearch] = useState('')
  const [vehicleFilter, setVehicleFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch parking slots from backend
  const fetchSlots = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getParkingSlots()
      setSlots(response.slots || [])

    } catch (err) {
      setError(err.message || 'Unable to load parking slots.')
    } finally {
      setLoading(false)
    }
  }

  // Load slots when page opens
  useEffect(() => {
    fetchSlots()
  }, [])

  // Logout admin
  const handleLogout = () => {
    adminLogout()
    navigate('/login', { replace: true })
  }

  // Calculate statistics
  const availableCount = slots.filter(
    slot => slot.status === 'AVAILABLE'
  ).length

  const occupiedCount = slots.filter(
    slot => slot.status === 'OCCUPIED'
  ).length

  // Search and filter slots
  const filteredSlots = slots.filter(slot => {
    const slotNumber = (slot.slotNumber || '').toLowerCase()
    const vehicleType = (slot.vehicleType || '').toLowerCase()
    const searchText = search.toLowerCase()

    const matchesSearch =
      slotNumber.includes(searchText) ||
      vehicleType.includes(searchText)

    const matchesVehicle =
      vehicleFilter === 'All' ||
      slot.vehicleType === vehicleFilter

    return matchesSearch && matchesVehicle
  })

  return (
    <div className="admin-slots-container">

      {/* Admin Sidebar */}
      <aside className="admin-slots-sidebar">

        <div className="admin-slots-logo">

          <div className="admin-slots-logo-icon">
            <Car size={24} />
          </div>

          <h2>
            Park<span>Ease</span>
          </h2>

        </div>

        <p className="admin-slots-label">ADMIN MENU</p>

        <nav className="admin-slots-nav">

          <Link to="/admin-dashboard" className="admin-slots-link">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            to="/admin-parking-slots"
            className="admin-slots-link active"
          >
            <Car size={19} />
            Parking Slots
          </Link>

          <Link to="/admin-bookings" className="admin-slots-link">
            <CalendarDays size={19} />
            Bookings
          </Link>

          <Link to="/admin-users" className="admin-slots-link">
            <Users size={19} />
            Users
          </Link>

          <Link to="/admin-reports" className="admin-slots-link">
            <BarChart3 size={19} />
            Reports
          </Link>

          <Link to="/admin-settings" className="admin-slots-link">
            <Settings size={19} />
            Settings
          </Link>

        </nav>

        <button
          type="button"
          className="admin-slots-link admin-slots-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-slots-main">

        {/* Header */}
        <header className="admin-slots-header">

          <div>
            <h1>Parking Slots</h1>
            <p>Manage and monitor parking space availability.</p>
          </div>

          <button
            type="button"
            className="add-slot-btn"
            onClick={fetchSlots}
            disabled={loading}
          >
            <RefreshCw size={18} />
            Refresh Slots
          </button>

        </header>

        {/* Statistics */}
        <section className="admin-slots-stats">

          <div className="admin-slot-stat-card">

            <div className="admin-slot-stat-icon">
              <Car size={22} />
            </div>

            <div>
              <p>Total Slots</p>
              <h2>{slots.length}</h2>
            </div>

          </div>

          <div className="admin-slot-stat-card">

            <div className="admin-slot-stat-icon available-icon">
              <Car size={22} />
            </div>

            <div>
              <p>Available Slots</p>
              <h2>{availableCount}</h2>
            </div>

          </div>

          <div className="admin-slot-stat-card">

            <div className="admin-slot-stat-icon occupied-icon">
              <Car size={22} />
            </div>

            <div>
              <p>Occupied Slots</p>
              <h2>{occupiedCount}</h2>
            </div>

          </div>

        </section>

        {/* Search and Table */}
        <section className="admin-slots-content">

          <div className="admin-slots-content-heading">

            <div>
              <h2>All Parking Slots</h2>
              <p>Live information from the parking database.</p>
            </div>

            <div className="admin-slots-search">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search slot number or vehicle type..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

            </div>

          </div>

          {/* Vehicle Filter */}
          <div className="booking-filters">

            {['All', 'CAR', 'BIKE', 'EV'].map(type => (

              <button
                type="button"
                key={type}
                className={
                  vehicleFilter === type
                    ? 'filter-btn selected-filter'
                    : 'filter-btn'
                }
                onClick={() => setVehicleFilter(type)}
              >
                {type}
              </button>

            ))}

          </div>

          {/* Parking Slots Table */}
          <div className="admin-slots-table-wrapper">

            {loading ? (

              <div className="admin-no-slots">
                Loading parking slots...
              </div>

            ) : error ? (

              <div className="admin-no-slots">

                <p>{error}</p>

                <button onClick={fetchSlots}>
                  Try Again
                </button>

              </div>

            ) : (

              <table className="admin-slots-table">

                <thead>
                  <tr>
                    <th>Slot ID</th>
                    <th>Location</th>
                    <th>Vehicle Type</th>
                    <th>Price / Hour</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredSlots.length > 0 ? (

                    filteredSlots.map(slot => (

                      <tr key={slot.id}>

                        <td className="admin-slot-id">
                          {slot.slotNumber || 'N/A'}
                        </td>

                        <td>

                          <div className="admin-slot-location">
                            <MapPin size={15} />
                            Not assigned
                          </div>

                        </td>

                        <td>
                          {slot.vehicleType || 'N/A'}
                        </td>

                        <td className="admin-slot-price">
                          Not configured
                        </td>

                        <td>

                          <span
                            className={`admin-slot-status ${
                              slot.status === 'AVAILABLE'
                                ? 'slot-available'
                                : 'slot-occupied'
                            }`}
                          >
                            {slot.status || 'UNKNOWN'}
                          </span>

                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="5" className="admin-no-slots">
                        No parking slots found.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            )}

          </div>

        </section>

        {/* Footer */}
        <footer className="admin-slots-footer">

          <p>© 2026 ParkEase. Admin Management Panel.</p>

          <p>Smart Parking Management System</p>

        </footer>

      </main>

    </div>
  )
}

export default AdminParkingSlots