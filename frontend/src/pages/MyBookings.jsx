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
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react'

import './MyBookings.css'

function MyBookings() {
  const [filter, setFilter] = useState('All')

  const [bookings, setBookings] = useState([
    {
      id: 'PK2026001',
      location: 'MG Road, Bengaluru',
      date: '10 Dec 2026',
      time: '10:00 AM - 01:00 PM',
      slot: 'P-04',
      vehicle: 'Car',
      amount: 150,
      status: 'Completed'
    },
    {
      id: 'PK2026002',
      location: 'City Centre, Mangaluru',
      date: '12 Dec 2026',
      time: '02:00 PM - 04:00 PM',
      slot: 'P-09',
      vehicle: 'Bike',
      amount: 50,
      status: 'Active'
    },
    {
      id: 'PK2026003',
      location: 'Railway Station, Mysuru',
      date: '08 Dec 2026',
      time: '09:00 AM - 01:00 PM',
      slot: 'P-12',
      vehicle: 'Car',
      amount: 200,
      status: 'Completed'
    },
    {
      id: 'PK2026004',
      location: 'City Centre, Bengaluru',
      date: '05 Dec 2026',
      time: '11:00 AM - 01:00 PM',
      slot: 'P-06',
      vehicle: 'Bike',
      amount: 50,
      status: 'Cancelled'
    }
  ])

  const cancelBooking = (id) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (confirmCancel) {
      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking.id === id
            ? { ...booking, status: 'Cancelled' }
            : booking
        )
      )
    }
  }

  const filteredBookings =
    filter === 'All'
      ? bookings
      : bookings.filter((booking) => booking.status === filter)

  return (
    <div className="mybookings-container">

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

          <Link to="/my-bookings" className="sidebar-link active">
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

      {/* Main Content */}
      <main className="mybookings-main">

        <header className="mybookings-header">
          <div>
            <h1>My Bookings</h1>
            <p>View and manage all your parking reservations.</p>
          </div>

          <Link to="/user-dashboard" className="back-dashboard-btn">
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </header>

        {/* Booking Summary */}
        <section className="booking-summary">

          <div className="booking-summary-card">
            <CalendarDays size={23} />
            <div>
              <p>Total Bookings</p>
              <h2>{bookings.length}</h2>
            </div>
          </div>

          <div className="booking-summary-card">
            <Clock size={23} />
            <div>
              <p>Active</p>
              <h2>{bookings.filter(b => b.status === 'Active').length}</h2>
            </div>
          </div>

          <div className="booking-summary-card">
            <CheckCircle size={23} />
            <div>
              <p>Completed</p>
              <h2>{bookings.filter(b => b.status === 'Completed').length}</h2>
            </div>
          </div>

          <div className="booking-summary-card">
            <XCircle size={23} />
            <div>
              <p>Cancelled</p>
              <h2>{bookings.filter(b => b.status === 'Cancelled').length}</h2>
            </div>
          </div>

        </section>

        {/* Filter Buttons */}
        <section className="booking-list-section">

          <div className="booking-list-heading">
            <div>
              <h2>Booking History</h2>
              <p>All your parking reservations in one place.</p>
            </div>

            <Link to="/parking" className="new-booking-btn">
              + New Booking
            </Link>
          </div>

          <div className="booking-filters">
            {['All', 'Active', 'Completed', 'Cancelled'].map((item) => (
              <button
                key={item}
                className={filter === item ? 'filter-btn selected-filter' : 'filter-btn'}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Booking Cards */}
          <div className="booking-cards">

            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <div className="booking-card" key={booking.id}>

                  <div className="booking-card-top">
                    <div className="booking-location-icon">
                      <MapPin size={22} />
                    </div>

                    <div className="booking-location-info">
                      <h3>{booking.location}</h3>
                      <p>Booking ID: {booking.id}</p>
                    </div>

                    <span className={`booking-status status-${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="booking-details-grid">

                    <div>
                      <span>Date</span>
                      <p>{booking.date}</p>
                    </div>

                    <div>
                      <span>Time</span>
                      <p>{booking.time}</p>
                    </div>

                    <div>
                      <span>Parking Slot</span>
                      <p>{booking.slot}</p>
                    </div>

                    <div>
                      <span>Vehicle</span>
                      <p>{booking.vehicle}</p>
                    </div>

                  </div>

                  <div className="booking-card-bottom">
                    <div>
                      <span>Total Amount</span>
                      <h3>₹{booking.amount}</h3>
                    </div>

                    {booking.status === 'Active' && (
                      <button
                        className="cancel-booking-btn"
                        onClick={() => cancelBooking(booking.id)}
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>

                </div>
              ))
            ) : (
              <div className="no-bookings">
                <CalendarDays size={40} />
                <h3>No bookings found</h3>
                <p>There are no bookings in this category.</p>
              </div>
            )}

          </div>

        </section>

        <footer className="dashboard-footer">
          <p>© 2026 ParkEase. Smart Parking, Simplified.</p>
          <p>Made for a better parking experience.</p>
        </footer>

      </main>
    </div>
  )
}

export default MyBookings