import { useState } from 'react'
import { Link } from 'react-router-dom'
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
import './AdminBookings.css'

function AdminBookings() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedBooking, setSelectedBooking] = useState(null)

  const [bookings, setBookings] = useState([
    {
      id: 'BK1001',
      customer: 'Rahul Sharma',
      location: 'MG Road, Bengaluru',
      slot: 'P-01',
      vehicle: 'Car',
      date: '11 Dec 2026',
      time: '10:00 AM - 12:00 PM',
      amount: 100,
      status: 'Confirmed'
    },
    {
      id: 'BK1002',
      customer: 'Priya Nair',
      location: 'City Centre, Mangaluru',
      slot: 'P-03',
      vehicle: 'Bike',
      date: '11 Dec 2026',
      time: '11:00 AM - 01:00 PM',
      amount: 50,
      status: 'Active'
    },
    {
      id: 'BK1003',
      customer: 'Arjun Kumar',
      location: 'Railway Station, Mysuru',
      slot: 'P-05',
      vehicle: 'Car',
      date: '10 Dec 2026',
      time: '02:00 PM - 04:00 PM',
      amount: 100,
      status: 'Completed'
    },
    {
      id: 'BK1004',
      customer: 'Sneha Rao',
      location: 'MG Road, Bengaluru',
      slot: 'P-08',
      vehicle: 'Bike',
      date: '09 Dec 2026',
      time: '09:00 AM - 11:00 AM',
      amount: 50,
      status: 'Cancelled'
    },
    {
      id: 'BK1005',
      customer: 'Kiran Shetty',
      location: 'City Centre, Mangaluru',
      slot: 'P-10',
      vehicle: 'Car',
      date: '11 Dec 2026',
      time: '03:00 PM - 05:00 PM',
      amount: 100,
      status: 'Confirmed'
    }
  ])

  const updateStatus = (id, status) => {
    setBookings(previous =>
      previous.map(booking =>
        booking.id === id ? { ...booking, status } : booking
      )
    )
    setSelectedBooking(null)
  }

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch =
      booking.id.toLowerCase().includes(search.toLowerCase()) ||
      booking.customer.toLowerCase().includes(search.toLowerCase()) ||
      booking.location.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || booking.status === filter

    return matchesSearch && matchesFilter
  })

  return (
    <div className="admin-bookings-layout">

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

          <a href="#">
            <Users size={19} />
            Users
          </a>

          <a href="#">
            <BarChart3 size={19} />
            Reports
          </a>

          <a href="#">
            <Settings size={19} />
            Settings
          </a>
        </nav>

        <Link to="/login" className="admin-bookings-logout">
          <LogOut size={19} />
          Logout
        </Link>
      </aside>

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

        <section className="admin-bookings-stats">

          <div className="admin-bookings-stat">
            <span>Total Bookings</span>
            <h2>{bookings.length}</h2>
          </div>

          <div className="admin-bookings-stat">
            <span>Confirmed</span>
            <h2>{bookings.filter(b => b.status === 'Confirmed').length}</h2>
          </div>

          <div className="admin-bookings-stat">
            <span>Active</span>
            <h2>{bookings.filter(b => b.status === 'Active').length}</h2>
          </div>

          <div className="admin-bookings-stat">
            <span>Cancelled</span>
            <h2>{bookings.filter(b => b.status === 'Cancelled').length}</h2>
          </div>

        </section>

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
                  <option value="Confirmed">Confirmed</option>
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
                  <th>Location</th>
                  <th>Slot</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map(booking => (
                  <tr key={booking.id}>
                    <td className="booking-id">{booking.id}</td>
                    <td>{booking.customer}</td>
                    <td>{booking.location}</td>
                    <td>{booking.slot}</td>
                    <td>{booking.date}</td>
                    <td>₹{booking.amount}</td>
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
                ))}

                {filteredBookings.length === 0 && (
                  <tr>
                    <td colSpan="8" className="booking-empty">
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        {selectedBooking && (
          <div className="booking-modal-overlay">
            <div className="booking-modal">

              <div className="booking-modal-header">
                <h2>Booking Details</h2>
                <button onClick={() => setSelectedBooking(null)}>
                  <X size={20} />
                </button>
              </div>

              <div className="booking-modal-details">
                <p><strong>Booking ID:</strong> {selectedBooking.id}</p>
                <p><strong>Customer:</strong> {selectedBooking.customer}</p>
                <p><strong>Location:</strong> {selectedBooking.location}</p>
                <p><strong>Parking Slot:</strong> {selectedBooking.slot}</p>
                <p><strong>Vehicle:</strong> {selectedBooking.vehicle}</p>
                <p><strong>Date:</strong> {selectedBooking.date}</p>
                <p><strong>Time:</strong> {selectedBooking.time}</p>
                <p><strong>Amount:</strong> ₹{selectedBooking.amount}</p>
                <p><strong>Status:</strong> {selectedBooking.status}</p>
              </div>

              <div className="booking-modal-actions">
                <button
                  onClick={() => updateStatus(selectedBooking.id, 'Confirmed')}
                >
                  Confirm
                </button>

                <button
                  onClick={() => updateStatus(selectedBooking.id, 'Completed')}
                >
                  Complete
                </button>

                <button
                  className="cancel"
                  onClick={() => updateStatus(selectedBooking.id, 'Cancelled')}
                >
                  Cancel Booking
                </button>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default AdminBookings