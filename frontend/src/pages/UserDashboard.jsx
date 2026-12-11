import { Link } from 'react-router-dom'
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
  Menu
} from 'lucide-react'

import './UserDashboard.css'

function UserDashboard() {
  const bookings = [
    {
      id: 'PK2026001',
      location: 'Bengaluru - MG Road',
      date: '10 Dec 2026',
      slot: 'P-04',
      vehicle: 'Car',
      amount: '₹150',
      status: 'Completed'
    },
    {
      id: 'PK2026002',
      location: 'Mangaluru - City Centre',
      date: '12 Dec 2026',
      slot: 'P-09',
      vehicle: 'Bike',
      amount: '₹50',
      status: 'Active'
    },
    {
      id: 'PK2026003',
      location: 'Mysuru - Railway Station',
      date: '08 Dec 2026',
      slot: 'P-12',
      vehicle: 'Car',
      amount: '₹200',
      status: 'Completed'
    }
  ]

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-logo">
          <div className="logo-icon">
            <Car size={25} />
          </div>
          <h2>Park<span>Ease</span></h2>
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
          <Link to="/" className="sidebar-link logout-link">
            <LogOut size={19} />
            <span>Logout</span>
          </Link>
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
            <button className="notification-btn" aria-label="Notifications">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <div className="header-profile">
              <div className="profile-avatar">M</div>
              <div>
                <h4>Mahmad</h4>
                <p>Customer</p>
              </div>
            </div>
          </div>

        </header>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <p className="welcome-tag">WELCOME BACK</p>
            <h2>Hello, Mahmad! 👋</h2>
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
              <h2>24</h2>
              <span>All time bookings</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon gold">
              <Clock size={23} />
            </div>
            <div>
              <p>Active Bookings</p>
              <h2>02</h2>
              <span>Currently active</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle size={23} />
            </div>
            <div>
              <p>Completed</p>
              <h2>22</h2>
              <span>Successfully completed</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <Wallet size={23} />
            </div>
            <div>
              <p>Total Spent</p>
              <h2>₹2,450</h2>
              <span>Your parking expenses</span>
            </div>
          </div>

        </section>

        {/* Quick Parking Banner */}
        <section className="quick-parking-card">
          <div>
            <p className="quick-tag">PARKING MADE SIMPLE</p>
            <h2>Find your perfect parking spot.</h2>
            <p>Choose your location, select a slot and book your parking in minutes.</p>

            <Link to="/parking" className="quick-parking-btn">
              Explore Parking <ArrowUpRight size={18} />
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
              View All <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="bookings-table-wrapper">
            <table className="bookings-table">

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Slot</th>
                  <th>Vehicle</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="booking-id">{booking.id}</td>
                    <td>{booking.location}</td>
                    <td>{booking.date}</td>
                    <td>{booking.slot}</td>
                    <td>{booking.vehicle}</td>
                    <td className="booking-amount">{booking.amount}</td>
                    <td>
                      <span
                        className={`booking-status ${
                          booking.status === 'Active' ? 'status-active' : 'status-completed'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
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