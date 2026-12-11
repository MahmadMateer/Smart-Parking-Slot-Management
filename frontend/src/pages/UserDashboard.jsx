import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './UserDashboard.css'
import {
  LayoutDashboard,
  MapPin,
  CalendarDays,
  CreditCard,
  User,
  Settings,
  LogOut,
  Bell,
  Search,
  ArrowUpRight,
  Car,
  Clock,
  CheckCircle,
  Wallet,
  RefreshCw
} from 'lucide-react'

import { getBookings } from '../services/bookingService'

import './UserDashboard.css'

function UserDashboard() {
  const navigate = useNavigate()

  const [bookings, setBookings] = useState([])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load logged-in user and bookings
  useEffect(() => {
    try {
      const storedUser = JSON.parse(
        localStorage.getItem('user') || 'null'
      )

      setUser(storedUser)

      if (storedUser?.id) {
        fetchUserBookings(storedUser.id)
      } else {
        setError('Please login to view your dashboard.')
        setLoading(false)
      }
    } catch {
      setError('Unable to load user information.')
      setLoading(false)
    }
  }, [])

  // Fetch bookings from backend
  const fetchUserBookings = async (userId) => {
    try {
      setLoading(true)
      setError('')

      const response = await getBookings(userId)

      setBookings(
        Array.isArray(response.bookings)
          ? response.bookings
          : []
      )
    } catch (err) {
      setError(err.message || 'Unable to load your bookings.')
    } finally {
      setLoading(false)
    }
  }

  // Booking statistics
  const activeBookings = bookings.filter(
    (booking) => booking.status === 'ACTIVE'
  )

  const completedBookings = bookings.filter(
    (booking) => booking.status === 'COMPLETED'
  )

  // Format booking date
  const formatDate = (date) => {
    if (!date) return 'N/A'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'N/A'
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  // Format booking status
  const formatStatus = (status) => {
    if (status === 'ACTIVE') return 'Active'
    if (status === 'COMPLETED') return 'Completed'
    if (status === 'CANCELLED') return 'Cancelled'

    return status || 'Unknown'
  }

  // Status CSS class
  const getStatusClass = (status) => {
    if (status === 'ACTIVE') return 'status-active'
    if (status === 'COMPLETED') return 'status-completed'

    return 'status-cancelled'
  }

  // User information
  const userName = user?.name || 'Customer'
  const userInitial = userName.charAt(0).toUpperCase()

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    localStorage.removeItem('admin')

    navigate('/login', { replace: true })
  }

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-logo">
          <div className="logo-icon">
            <Car size={25} />
          </div>

          <h2>
            Park<span>Ease</span>
          </h2>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">

          <Link to="/user-dashboard" className="sidebar-link active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </Link>

          <Link to="/parking" className="sidebar-link">
            <MapPin size={19} />
            <span>Find Parking</span>
          </Link>

          <Link to="/my-bookings" className="sidebar-link">
            <CalendarDays size={19} />
            <span>My Bookings</span>
          </Link>

          <Link to="/payments" className="sidebar-link">
            <CreditCard size={19} />
            <span>Payments</span>
          </Link>

          <Link to="/profile" className="sidebar-link">
            <User size={19} />
            <span>My Profile</span>
          </Link>

          <Link to="/settings" className="sidebar-link">
            <Settings size={19} />
            <span>Settings</span>
          </Link>

        </nav>

        <div className="sidebar-bottom">

          <button
            className="sidebar-link logout-link"
            onClick={handleLogout}
            type="button"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">

          <div className="header-title">
            <h1>Dashboard</h1>
            <p>Manage your parking activities in one place.</p>
          </div>

          <div className="header-actions">

            <button
              className="notification-btn"
              aria-label="Notifications"
              type="button"
            >
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <div className="header-profile">

              <div className="profile-avatar">
                {userInitial}
              </div>

              <div>
                <h4>{userName}</h4>
                <p>Customer</p>
              </div>

            </div>

          </div>

        </header>

        {/* Welcome Section */}
        <section className="welcome-section">

          <div>
            <p className="welcome-tag">WELCOME BACK</p>

            <h2>Hello, {userName}! 👋</h2>

            <p>Ready to find your next parking spot?</p>
          </div>

          <Link to="/parking" className="primary-action">
            <Search size={18} />
            Find Parking
            <ArrowUpRight size={18} />
          </Link>

        </section>

        {/* Statistics */}
        <section className="dashboard-stats">

          <div className="stat-card">

            <div className="stat-icon blue">
              <CalendarDays size={23} />
            </div>

            <div>
              <p>Total Bookings</p>
              <h2>{bookings.length}</h2>
              <span>All your bookings</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon gold">
              <Clock size={23} />
            </div>

            <div>
              <p>Active Bookings</p>
              <h2>{activeBookings.length}</h2>
              <span>Currently active</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon green">
              <CheckCircle size={23} />
            </div>

            <div>
              <p>Completed</p>
              <h2>{completedBookings.length}</h2>
              <span>Successfully completed</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon purple">
              <Wallet size={23} />
            </div>

            <div>
              <p>Total Spent</p>
              <h2>Not available</h2>
              <span>Payment tracking not connected</span>
            </div>

          </div>

        </section>

        {/* Quick Parking Banner */}
        <section className="quick-parking-card">

          <div>

            <p className="quick-tag">PARKING MADE SIMPLE</p>

            <h2>Find your perfect parking spot.</h2>

            <p>
              Choose your location, select a slot and book your
              parking in minutes.
            </p>

            <Link to="/parking" className="quick-parking-btn">
              Explore Parking
              <ArrowUpRight size={18} />
            </Link>

          </div>

          <div className="quick-parking-icon">
            <Car size={90} strokeWidth={1.2} />
          </div>

        </section>

        {/* Recent Bookings */}
        <section className="recent-bookings-section">

          <div className="section-heading">

            <div>
              <h2>Recent Bookings</h2>
              <p>Check your latest parking activity.</p>
            </div>

            <Link to="/my-bookings" className="view-all-link">
              View All
              <ArrowUpRight size={16} />
            </Link>

          </div>

          <div className="bookings-table-wrapper">

            {loading ? (

              <div className="dashboard-message">
                <RefreshCw size={22} className="loading-icon" />
                <p>Loading your bookings...</p>
              </div>

            ) : error ? (

              <div className="dashboard-message">

                <p>{error}</p>

                {user?.id && (
                  <button
                    className="retry-btn"
                    onClick={() => fetchUserBookings(user.id)}
                    type="button"
                  >
                    Try Again
                  </button>
                )}

              </div>

            ) : bookings.length === 0 ? (

              <div className="dashboard-message">

                <Car size={35} />

                <h3>No bookings yet</h3>

                <p>Your parking bookings will appear here.</p>

                <Link to="/parking" className="quick-parking-btn">
                  Find Parking
                </Link>

              </div>

            ) : (

              <table className="bookings-table">

                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Location</th>
                    <th>Date</th>
                    <th>Slot</th>
                    <th>Vehicle Number</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {bookings.slice(0, 5).map((booking) => (

                    <tr key={booking.id}>

                      <td className="booking-id">
                        PK{String(booking.id).padStart(6, '0')}
                      </td>

                      <td>Not provided</td>

                      <td>{formatDate(booking.bookedAt)}</td>

                      <td>{booking.slotNumber || 'N/A'}</td>

                      <td>{booking.vehicleNumber || 'N/A'}</td>

                      <td>
                        <span
                          className={`booking-status ${getStatusClass(
                            booking.status
                          )}`}
                        >
                          {formatStatus(booking.status)}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            )}

          </div>

        </section>

        {/* Footer */}
        <footer className="dashboard-footer">
          <p>© 2026 ParkEase. Smart Parking, Simplified.</p>
          <p>Made for a better parking experience.</p>
        </footer>

      </main>

    </div>
  )
}

export default UserDashboard