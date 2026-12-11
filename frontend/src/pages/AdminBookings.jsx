import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Search,
  Filter,
  Eye,
  X
} from 'lucide-react'

import {
  getAdminBookings,
  updateAdminBookingStatus,
  adminLogout
} from '../services/adminService'

import './AdminBookings.css'

function AdminBookings() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedBooking, setSelectedBooking] = useState(null)

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState('')

  // Fetch real bookings from backend
  const fetchBookings = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getAdminBookings()

      const data = (response.bookings || []).map(booking => {
        const rawStatus = booking.status?.toUpperCase()

        return {
          ...booking,
          displayId: booking.bookingId || `BK${booking.id}`,
          customer: booking.customer || 'Unknown',
          location: 'Not available',
          slot: booking.slotNumber || 'N/A',
          vehicle: booking.vehicle || 'N/A',
          vehicleNumber: booking.vehicleNumber || 'N/A',
          date: booking.bookedAt
            ? new Date(booking.bookedAt).toLocaleDateString('en-IN')
            : 'N/A',
          time: booking.bookedAt
            ? new Date(booking.bookedAt).toLocaleTimeString('en-IN')
            : 'N/A',
          amount: null,
          status:
            rawStatus === 'ACTIVE'
              ? 'Active'
              : rawStatus === 'COMPLETED'
                ? 'Completed'
                : rawStatus === 'CANCELLED'
                  ? 'Cancelled'
                  : rawStatus
        }
      })

      setBookings(data)

    } catch (err) {
      setError(err.message || 'Unable to load bookings.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  // Update booking status in database
  const updateStatus = async (booking, status) => {
    try {
      setUpdating(true)
      setError('')

      await updateAdminBookingStatus(booking.id, status.toUpperCase())

      setSelectedBooking(null)

      await fetchBookings()

    } catch (err) {
      setError(err.message || 'Unable to update booking.')
    } finally {
      setUpdating(false)
    }
  }

  // Logout
  const handleLogout = () => {
    adminLogout()
    navigate('/login')
  }

  // Search and filter
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch =
      booking.displayId.toLowerCase().includes(search.toLowerCase()) ||
      booking.customer.toLowerCase().includes(search.toLowerCase()) ||
      booking.vehicleNumber.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || booking.status === filter

    return matchesSearch && matchesFilter
  })

  const totalBookings = bookings.length
  const activeBookings = bookings.filter(b => b.status === 'Active').length
  const completedBookings = bookings.filter(b => b.status === 'Completed').length
  const cancelledBookings = bookings.filter(b => b.status === 'Cancelled').length

  return (
    <div className="admin-bookings-layout">

      {/* Sidebar */}
      <aside className="admin-bookings-sidebar">

        <div className="admin-bookings-brand">
          <div className="admin-bookings-logo">P</div>
          <span>ParkEase</span>
        </div>

        <p className="admin-bookings-menu-label">ADMIN MENU</p>

        <nav className="admin-bookings-nav">

          <Link to="/admin-dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/admin-parking-slots">
            <Car size={19} />
            Parking Slots
          </Link>

          <Link to="/admin-bookings" className="active">
            <CalendarCheck size={19} />
            Bookings
          </Link>

          <Link to="/admin-users">
            <Users size={19} />
            Users
          </Link>

          <a href="#" onClick={e => e.preventDefault()}>
            <BarChart3 size={19} />
            Reports
          </a>

          <a href="#" onClick={e => e.preventDefault()}>
            <Settings size={19} />
            Settings
          </a>

        </nav>

        <button
          type="button"
          className="admin-bookings-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-bookings-main">

        <header className="admin-bookings-header">

          <div>
            <h1>Booking Management</h1>
            <p>View and manage all parking reservations.</p>
          </div>

          <div className="admin-bookings-admin">
            <div className="admin-bookings-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>System Admin</span>
            </div>
          </div>

        </header>

        {/* Error */}
        {error && (
          <div className="login-feedback login-error" role="alert">
            {error}
          </div>
        )}

        {/* Statistics */}
        <section className="admin-bookings-stats">

          <div className="admin-bookings-stat">
            <span>Total Bookings</span>
            <h2>{totalBookings}</h2>
          </div>

          <div className="admin-bookings-stat">
            <span>Active</span>
            <h2>{activeBookings}</h2>
          </div>

          <div className="admin-bookings-stat">
            <span>Completed</span>
            <h2>{completedBookings}</h2>
          </div>

          <div className="admin-bookings-stat">
            <span>Cancelled</span>
            <h2>{cancelledBookings}</h2>
          </div>

        </section>

        {/* Bookings Table */}
        <section className="admin-bookings-content">

          <div className="admin-bookings-toolbar">

            <div>
              <h2>All Reservations</h2>
              <p>Manage customer parking bookings.</p>
            </div>

            <div className="admin-bookings-controls">

              <div className="admin-bookings-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <div className="admin-bookings-filter">
                <Filter size={17} />

                <select
                  value={filter}
                  onChange={e => setFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

              </div>

            </div>

          </div>

          <div className="admin-bookings-table-wrapper">

            <table className="admin-bookings-table">

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Vehicle</th>
                  <th>Slot</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="7" className="booking-empty">
                      Loading bookings...
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map(booking => (

                    <tr key={booking.id}>

                      <td className="booking-id">
                        {booking.displayId}
                      </td>

                      <td>{booking.customer}</td>

                      <td>{booking.vehicle}</td>

                      <td>{booking.slot}</td>

                      <td>{booking.date}</td>

                      <td>
                        <span className={`booking-status ${booking.status.toLowerCase()}`}>
                          {booking.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="booking-view-btn"
                          onClick={() => setSelectedBooking(booking)}
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>

                    </tr>

                  ))
                )}

                {!loading && filteredBookings.length === 0 && (
                  <tr>
                    <td colSpan="7" className="booking-empty">
                      No bookings found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* Booking Details Modal */}
        {selectedBooking && (

          <div className="booking-modal-overlay">

            <div className="booking-modal">

              <div className="booking-modal-header">

                <h2>Booking Details</h2>

                <button
                  onClick={() => setSelectedBooking(null)}
                  disabled={updating}
                >
                  <X size={20} />
                </button>

              </div>

              <div className="booking-modal-details">

                <p><strong>Booking ID:</strong> {selectedBooking.displayId}</p>
                <p><strong>Customer:</strong> {selectedBooking.customer}</p>
                <p><strong>Email:</strong> {selectedBooking.email || 'N/A'}</p>
                <p><strong>Vehicle:</strong> {selectedBooking.vehicle}</p>
                <p><strong>Vehicle Number:</strong> {selectedBooking.vehicleNumber}</p>
                <p><strong>Parking Slot:</strong> {selectedBooking.slot}</p>
                <p><strong>Date:</strong> {selectedBooking.date}</p>
                <p><strong>Time:</strong> {selectedBooking.time}</p>
                <p><strong>Status:</strong> {selectedBooking.status}</p>

              </div>

              <div className="booking-modal-actions">

                {selectedBooking.status !== 'Active' && (
                  <button
                    onClick={() => updateStatus(selectedBooking, 'Active')}
                    disabled={updating}
                  >
                    Reactivate
                  </button>
                )}

                {selectedBooking.status === 'Active' && (
                  <button
                    onClick={() => updateStatus(selectedBooking, 'Completed')}
                    disabled={updating}
                  >
                    Complete
                  </button>
                )}

                {selectedBooking.status !== 'Cancelled' && (
                  <button
                    className="cancel"
                    onClick={() => updateStatus(selectedBooking, 'Cancelled')}
                    disabled={updating}
                  >
                    Cancel Booking
                  </button>
                )}

              </div>

              {updating && <p>Updating booking...</p>}

            </div>

          </div>

        )}

      </main>

    </div>
  )
}

export default AdminBookings