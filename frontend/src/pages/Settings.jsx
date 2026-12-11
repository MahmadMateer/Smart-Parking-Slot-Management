import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  MapPin,
  CalendarDays,
  CreditCard,
  User,
  Settings as SettingsIcon,
  LogOut,
  Car,
  ArrowLeft,
  Bell,
  ShieldCheck,
  Lock,
  Mail,
  Smartphone,
  Save
} from 'lucide-react'

import './Settings.css'

function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    booking: true,
    offers: false
  })

  const [privacy, setPrivacy] = useState({
    location: true,
    remember: false
  })

  const [saved, setSaved] = useState(false)

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    })
    setSaved(false)
  }

  const togglePrivacy = (key) => {
    setPrivacy({
      ...privacy,
      [key]: !privacy[key]
    })
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
  }

  return (
    <div className="settings-container">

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
          <Link to="/user-dashboard" className="sidebar-link">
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

          <Link to="/settings" className="sidebar-link active">
            <SettingsIcon size={19} />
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

      {/* Main Content */}
      <main className="settings-main">

        <header className="settings-header">
          <div>
            <h1>Settings</h1>
            <p>Manage your account preferences and privacy.</p>
          </div>

          <Link to="/user-dashboard" className="settings-back-btn">
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </header>

        {/* Notification Settings */}
        <section className="settings-card">

          <div className="settings-card-heading">
            <div className="settings-heading-icon">
              <Bell size={22} />
            </div>

            <div>
              <h2>Notification Preferences</h2>
              <p>Choose how ParkEase communicates with you.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <Mail size={19} />
              <div>
                <h3>Email Notifications</h3>
                <p>Receive updates through your email.</p>
              </div>
            </div>

            <button
              type="button"
              className={`settings-toggle ${notifications.email ? 'toggle-on' : ''}`}
              onClick={() => toggleNotification('email')}
              aria-label="Toggle email notifications"
            >
              <span />
            </button>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <Smartphone size={19} />
              <div>
                <h3>SMS Notifications</h3>
                <p>Receive booking alerts on your phone.</p>
              </div>
            </div>

            <button
              type="button"
              className={`settings-toggle ${notifications.sms ? 'toggle-on' : ''}`}
              onClick={() => toggleNotification('sms')}
              aria-label="Toggle SMS notifications"
            >
              <span />
            </button>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <CalendarDays size={19} />
              <div>
                <h3>Booking Updates</h3>
                <p>Get booking confirmation and cancellation alerts.</p>
              </div>
            </div>

            <button
              type="button"
              className={`settings-toggle ${notifications.booking ? 'toggle-on' : ''}`}
              onClick={() => toggleNotification('booking')}
              aria-label="Toggle booking notifications"
            >
              <span />
            </button>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <Bell size={19} />
              <div>
                <h3>Offers and Promotions</h3>
                <p>Receive special offers and discounts.</p>
              </div>
            </div>

            <button
              type="button"
              className={`settings-toggle ${notifications.offers ? 'toggle-on' : ''}`}
              onClick={() => toggleNotification('offers')}
              aria-label="Toggle offers notifications"
            >
              <span />
            </button>
          </div>

        </section>

        {/* Privacy Settings */}
        <section className="settings-card">

          <div className="settings-card-heading">
            <div className="settings-heading-icon">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2>Privacy Preferences</h2>
              <p>Control how your information is used.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <MapPin size={19} />
              <div>
                <h3>Location Access</h3>
                <p>Allow location access for nearby parking suggestions.</p>
              </div>
            </div>

            <button
              type="button"
              className={`settings-toggle ${privacy.location ? 'toggle-on' : ''}`}
              onClick={() => togglePrivacy('location')}
              aria-label="Toggle location access preference"
            >
              <span />
            </button>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <Lock size={19} />
              <div>
                <h3>Remember My Device</h3>
                <p>Keep this device remembered for future visits.</p>
              </div>
            </div>

            <button
              type="button"
              className={`settings-toggle ${privacy.remember ? 'toggle-on' : ''}`}
              onClick={() => togglePrivacy('remember')}
              aria-label="Toggle remember device preference"
            >
              <span />
            </button>
          </div>

        </section>

        {/* Security Settings */}
        <section className="settings-card">

          <div className="settings-card-heading">
            <div className="settings-heading-icon">
              <Lock size={22} />
            </div>

            <div>
              <h2>Account Security</h2>
              <p>Keep your ParkEase account protected.</p>
            </div>
          </div>

          <div className="security-info">
            <div>
              <h3>Password</h3>
              <p>Update your password regularly to protect your account.</p>
            </div>

            <Link to="/change-password" className="change-password-btn">
              Change Password
            </Link>
          </div>

        </section>

        {/* Save Settings */}
        <div className="settings-save-section">

          {saved && (
            <p className="settings-success">
              Settings saved successfully!
            </p>
          )}

          <button className="settings-save-btn" onClick={handleSave}>
            <Save size={17} />
            Save Settings
          </button>

        </div>

        <footer className="dashboard-footer">
          <p>© 2026 ParkEase. Smart Parking, Simplified.</p>
          <p>Made for a better parking experience.</p>
        </footer>

      </main>
    </div>
  )
}

export default Settings