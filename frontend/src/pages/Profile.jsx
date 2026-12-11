import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  MapPin,
  CalendarDays,
  CreditCard,
  User,
  Settings,
  LogOut,
  Car,
  Camera,
  Save,
  ArrowLeft,
  Mail,
  Phone,
  MapPinned
} from 'lucide-react'

import './Profile.css'

function Profile() {
  const [profile, setProfile] = useState({
    name: 'Mahmad Mateer',
    email: 'mahmad@example.com',
    phone: '+91 9876543210',
    city: 'Mangaluru',
    address: 'Karnataka, India'
  })

  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
    setSaved(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
  }

  return (
    <div className="profile-container">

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

          <Link to="/profile" className="sidebar-link active">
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

      {/* Main Content */}
      <main className="profile-main">

        <header className="profile-header">
          <div>
            <h1>My Profile</h1>
            <p>Manage your personal information and account details.</p>
          </div>

          <Link to="/user-dashboard" className="profile-back-btn">
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </header>

        {/* Profile Card */}
        <section className="profile-card">

          <div className="profile-cover"></div>

          <div className="profile-user-info">

            <div className="profile-avatar-large">
              M
              <button className="profile-camera-btn" type="button">
                <Camera size={16} />
              </button>
            </div>

            <div>
              <h2>{profile.name}</h2>
              <p>ParkEase Customer</p>
            </div>

          </div>

          <div className="profile-divider"></div>

          {/* Profile Form */}
          <form className="profile-form" onSubmit={handleSubmit}>

            <div className="profile-form-heading">
              <div>
                <h3>Personal Information</h3>
                <p>Update your personal details below.</p>
              </div>
            </div>

            <div className="profile-input-grid">

              <div className="profile-field">
                <label>Full Name</label>
                <div className="profile-input-wrapper">
                  <User size={18} />
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <div className="profile-input-wrapper">
                  <Mail size={18} />
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <div className="profile-input-wrapper">
                  <Phone size={18} />
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>City</label>
                <div className="profile-input-wrapper">
                  <MapPin size={18} />
                  <input
                    type="text"
                    name="city"
                    value={profile.city}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="profile-field full-width">
                <label>Address</label>
                <div className="profile-input-wrapper">
                  <MapPinned size={18} />
                  <input
                    type="text"
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

            </div>

            <div className="profile-form-bottom">

              {saved && (
                <p className="profile-success">
                  Profile updated successfully!
                </p>
              )}

              <button type="submit" className="save-profile-btn">
                <Save size={17} />
                Save Changes
              </button>

            </div>

          </form>

        </section>

        <footer className="dashboard-footer">
          <p>© 2026 ParkEase. Smart Parking, Simplified.</p>
          <p>Made for a better parking experience.</p>
        </footer>

      </main>
    </div>
  )
}

export default Profile