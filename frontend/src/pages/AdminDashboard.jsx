import {
  LayoutDashboard,
  CarFront,
  Users,
  CalendarDays,
  IndianRupee,
  BarChart3,
  Settings,
  LogOut,
  MapPin,
  CheckCircle2,
  Clock,
  ParkingCircle
} from 'lucide-react'

import { Link } from 'react-router-dom'
import './AdminDashboard.css'

function AdminDashboard() {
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

        <Link to="/login" className="admin-logout">
          <LogOut size={19} /> Logout
        </Link>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Header */}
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

          </div>

        </header>

        {/* Statistics */}
        <section className="admin-stats">

          <div className="admin-stat-card">
            <div className="admin-stat-icon navy">
              <CarFront />
            </div>

            <p>Total Parking Slots</p>
            <h2>250</h2>
            <small>Registered parking spaces</small>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon green">
              <CheckCircle2 />
            </div>

            <p>Available Slots</p>
            <h2>145</h2>
            <small>Currently available</small>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon gold">
              <Clock />
            </div>

            <p>Occupied Slots</p>
            <h2>105</h2>
            <small>Currently occupied</small>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon blue">
              <Users />
            </div>

            <p>Total Users</p>
            <h2>1,280</h2>
            <small>Registered customers</small>
          </div>

        </section>

        {/* Revenue Overview */}
        <section className="admin-revenue">

          <div>
            <span>REVENUE OVERVIEW</span>
            <h2>₹48,650</h2>
            <p>Total sample revenue</p>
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
              <p>Current parking space status</p>
            </div>
          </div>

          <div className="slot-overview">

            <div>
              <span className="slot-dot available-dot"></span>
              <strong>145</strong>
              <p>Available</p>
            </div>

            <div>
              <span className="slot-dot occupied-dot"></span>
              <strong>105</strong>
              <p>Occupied</p>
            </div>

            <div>
              <span className="slot-dot total-dot"></span>
              <strong>250</strong>
              <p>Total Slots</p>
            </div>

          </div>

          <div className="slot-progress">
            <div></div>
          </div>

          <p className="slot-note">
            42% of parking slots are currently occupied.
          </p>

        </section>

        {/* Recent Bookings */}
        <section className="admin-content-card">

          <div className="admin-section-heading">
            <div>
              <h2>Recent Bookings</h2>
              <p>Latest customer reservations</p>
            </div>

            <Link to="/admin-bookings" className="admin-view-all">
              View All
            </Link>
          </div>

          <div className="admin-booking-table">

            <div className="admin-booking-row table-heading">
              <span>CUSTOMER</span>
              <span>LOCATION</span>
              <span>SLOT</span>
              <span>AMOUNT</span>
              <span>STATUS</span>
            </div>

            <div className="admin-booking-row">

              <strong>Rahul Sharma</strong>

              <span>
                <MapPin size={14} /> Bengaluru
              </span>

              <span>P-102</span>

              <strong>₹100</strong>

              <span className="admin-status active-status">
                Active
              </span>

            </div>

            <div className="admin-booking-row">

              <strong>Priya Shetty</strong>

              <span>
                <MapPin size={14} /> Mangaluru
              </span>

              <span>P-025</span>

              <strong>₹80</strong>

              <span className="admin-status completed-status">
                Completed
              </span>

            </div>

            <div className="admin-booking-row">

              <strong>Arjun Kumar</strong>

              <span>
                <MapPin size={14} /> Mysuru
              </span>

              <span>P-041</span>

              <strong>₹120</strong>

              <span className="admin-status active-status">
                Active
              </span>

            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default AdminDashboard