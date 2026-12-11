import { useState } from 'react'
import {
  LayoutDashboard,
  CarFront,
  Users,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  ParkingCircle,
  Bell,
  ShieldCheck,
  User,
  Save
} from 'lucide-react'

import { Link } from 'react-router-dom'
import './AdminSettings.css'

function AdminSettings() {
  const [adminName, setAdminName] = useState('Administrator')
  const [email, setEmail] = useState('admin@parkease.com')
  const [notifications, setNotifications] = useState(true)
  const [bookingAlerts, setBookingAlerts] = useState(true)
  const [message, setMessage] = useState('')

  const handleSave = (e) => {
    e.preventDefault()
    setMessage('Settings saved successfully!')

    setTimeout(() => {
      setMessage('')
    }, 3000)
  }

  return (
    <div className="admin-settings">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <Link to="/" className="admin-logo">
          <ParkingCircle size={30} />
          Park<span>Ease</span>
        </Link>

        <p className="admin-menu-label">ADMIN PANEL</p>

        <nav className="admin-nav">

          <Link to="/admin-dashboard">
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

          <Link to="/admin-settings" className="selected">
            <Settings /> Settings
          </Link>

        </nav>

        <Link to="/login" className="admin-logout">
          <LogOut size={19} /> Logout
        </Link>

      </aside>

      {/* Main Content */}
      <main className="admin-settings-main">

        <header className="admin-settings-header">
          <div>
            <span>ADMINISTRATION</span>
            <h1>Admin Settings</h1>
            <p>Manage your administrator account and preferences.</p>
          </div>
        </header>

        {message && (
          <div className="settings-success">
            {message}
          </div>
        )}

        <form onSubmit={handleSave}>

          {/* Administrator Profile */}
          <section className="settings-card">

            <div className="settings-card-heading">

              <div className="settings-heading-icon">
                <User />
              </div>

              <div>
                <h2>Administrator Profile</h2>
                <p>Manage your account information.</p>
              </div>

            </div>

            <div className="settings-form-grid">

              <div className="settings-field">
                <label>Administrator Name</label>

                <input
                  type="text"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  required
                />
              </div>

              <div className="settings-field">
                <label>Email Address</label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

            </div>

          </section>

          {/* Notification Preferences */}
          <section className="settings-card">

            <div className="settings-card-heading">

              <div className="settings-heading-icon">
                <Bell />
              </div>

              <div>
                <h2>Notification Preferences</h2>
                <p>Control which updates you receive.</p>
              </div>

            </div>

            <div className="admin-setting-option">

              <div>
                <strong>Email Notifications</strong>
                <p>Receive important system updates through email.</p>
              </div>

              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />

            </div>

            <div className="admin-setting-option">

              <div>
                <strong>Booking Alerts</strong>
                <p>Get notified when a new parking booking is created.</p>
              </div>

              <input
                type="checkbox"
                checked={bookingAlerts}
                onChange={(e) => setBookingAlerts(e.target.checked)}
              />

            </div>

          </section>

          {/* Security */}
          <section className="settings-card">

            <div className="settings-card-heading">

              <div className="settings-heading-icon">
                <ShieldCheck />
              </div>

              <div>
                <h2>Security</h2>
                <p>Keep your administrator account secure.</p>
              </div>

            </div>

            <div className="security-info">

              <ShieldCheck size={25} />

              <div>
                <strong>Administrator Account</strong>
                <p>
                  Only authorized administrators should access
                  this dashboard.
                </p>
              </div>

            </div>

          </section>

          {/* Save Button */}
          <button type="submit" className="admin-settings-save">
            <Save size={18} />
            Save Changes
          </button>

        </form>

      </main>

    </div>
  )
}

export default AdminSettings