import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  Users,
  BarChart3,
  Settings,
  LogOut,
  IndianRupee,
  TrendingUp,
  Download,
  Activity,
  RefreshCw
} from 'lucide-react'

import {
  getAdminBookings
} from '../services/adminService'

import {
  getParkingSlots
} from '../services/parkingService'

import {
  adminLogout
} from '../services/adminService'

import './AdminReports.css'

function AdminReports() {
  const navigate = useNavigate()

  const [period, setPeriod] = useState('This Month')
  const [bookings, setBookings] = useState([])
  const [slots, setSlots] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch live reports data
  const fetchReports = async () => {
    try {
      setLoading(true)
      setError('')

      const [bookingResponse, slotResponse] = await Promise.all([
        getAdminBookings(),
        getParkingSlots()
      ])

      setBookings(bookingResponse.bookings || [])
      setSlots(slotResponse.slots || [])

    } catch (err) {
      setError(err.message || 'Unable to load reports.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReports()
  }, [])

  // Admin logout
  const handleLogout = () => {
    adminLogout()
    navigate('/login', { replace: true })
  }

  // Filter bookings based on selected period
  const filteredBookings = bookings.filter(booking => {
    if (!booking.bookedAt) return false

    const bookingDate = new Date(booking.bookedAt)
    const now = new Date()

    if (Number.isNaN(bookingDate.getTime())) return false

    if (period === 'This Month') {
      return (
        bookingDate.getMonth() === now.getMonth() &&
        bookingDate.getFullYear() === now.getFullYear()
      )
    }

    if (period === 'Last Month') {
      const lastMonth = new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        1
      )

      return (
        bookingDate.getMonth() === lastMonth.getMonth() &&
        bookingDate.getFullYear() === lastMonth.getFullYear()
      )
    }

    if (period === 'Last 3 Months') {
      const threeMonthsAgo = new Date(
        now.getFullYear(),
        now.getMonth() - 3,
        now.getDate()
      )

      return bookingDate >= threeMonthsAgo && bookingDate <= now
    }

    if (period === 'This Year') {
      return bookingDate.getFullYear() === now.getFullYear()
    }

    return true
  })

  // Booking statistics
  const totalBookings = filteredBookings.length

  const completedBookings = filteredBookings.filter(
    booking => booking.status?.toUpperCase() === 'COMPLETED'
  ).length

  const activeBookings = filteredBookings.filter(
    booking => booking.status?.toUpperCase() === 'ACTIVE'
  ).length

  const cancelledBookings = filteredBookings.filter(
    booking => booking.status?.toUpperCase() === 'CANCELLED'
  ).length

  const cancellationRate = totalBookings > 0
    ? ((cancelledBookings / totalBookings) * 100).toFixed(1)
    : '0.0'

  const availableSlots = slots.filter(
    slot => slot.status === 'AVAILABLE'
  ).length

  const occupiedSlots = slots.filter(
    slot => slot.status === 'OCCUPIED'
  ).length

  // Monthly booking chart
  const monthlyBookings = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))

    const month = date.toLocaleString('en-IN', {
      month: 'short'
    })

    const count = bookings.filter(booking => {
      if (!booking.bookedAt) return false

      const bookingDate = new Date(booking.bookedAt)

      return (
        bookingDate.getMonth() === date.getMonth() &&
        bookingDate.getFullYear() === date.getFullYear()
      )
    }).length

    return {
      month,
      count
    }
  })

  const maxBookings = Math.max(
    ...monthlyBookings.map(item => item.count),
    1
  )

  // Export CSV report
  const handleDownload = () => {
    const report = [
      ['ParkEase Parking Report'],
      ['Period', period],
      [],
      ['Booking Statistics'],
      ['Total Bookings', totalBookings],
      ['Completed Bookings', completedBookings],
      ['Active Bookings', activeBookings],
      ['Cancelled Bookings', cancelledBookings],
      ['Cancellation Rate', `${cancellationRate}%`],
      [],
      ['Parking Statistics'],
      ['Total Slots', slots.length],
      ['Available Slots', availableSlots],
      ['Occupied Slots', occupiedSlots],
      [],
      ['Booking ID', 'Customer', 'Vehicle', 'Slot', 'Date', 'Status'],
      ...filteredBookings.map(booking => [
        booking.id,
        booking.customer || 'Unknown',
        booking.vehicle || 'N/A',
        booking.slotNumber || 'N/A',
        booking.bookedAt
          ? new Date(booking.bookedAt).toLocaleDateString('en-IN')
          : 'N/A',
        booking.status || 'N/A'
      ])
    ]

    const csv = report
      .map(row =>
        row.map(value =>
          `"${String(value ?? '').replace(/"/g, '""')}"`
        ).join(',')
      )
      .join('\n')

    const blob = new Blob(
      ['\uFEFF' + csv],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'ParkEase-Report.csv'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }

  return (
    <div className="admin-reports-layout">

      {/* Sidebar */}
      <aside className="admin-reports-sidebar">

        <div className="admin-reports-brand">
          <div className="admin-reports-logo">P</div>
          <span>ParkEase</span>
        </div>

        <p className="admin-reports-menu-label">ADMIN MENU</p>

        <nav className="admin-reports-nav">

          <Link to="/admin-dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/admin-parking-slots">
            <Car size={19} />
            Parking Slots
          </Link>

          <Link to="/admin-bookings">
            <CalendarCheck size={19} />
            Bookings
          </Link>

          <Link to="/admin-users">
            <Users size={19} />
            Users
          </Link>

          <Link to="/admin-reports" className="active">
            <BarChart3 size={19} />
            Reports
          </Link>

          <Link to="/admin-settings">
            <Settings size={19} />
            Settings
          </Link>

        </nav>

        <button
          type="button"
          className="admin-reports-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-reports-main">

        {/* Header */}
        <header className="admin-reports-header">

          <div>
            <h1>Reports & Analytics</h1>
            <p>Monitor parking performance and business growth.</p>
          </div>

          <div className="admin-reports-header-actions">

            <select
              value={period}
              onChange={e => setPeriod(e.target.value)}
            >
              <option>This Month</option>
              <option>Last Month</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>

            <button
              onClick={handleDownload}
              disabled={loading || !!error}
            >
              <Download size={17} />
              Export Report
            </button>

            <button
              onClick={fetchReports}
              disabled={loading}
              title="Refresh reports"
            >
              <RefreshCw size={17} />
            </button>

          </div>

        </header>

        {loading ? (

          <div className="admin-report-panel">
            <p>Loading report information...</p>
          </div>

        ) : error ? (

          <div className="admin-report-panel">
            <p>{error}</p>

            <button onClick={fetchReports}>
              Try Again
            </button>
          </div>

        ) : (

          <>

            {/* Statistics */}
            <section className="admin-reports-stats">

              <div className="admin-report-card">

                <div className="admin-report-card-top">
                  <span>Total Revenue</span>

                  <div className="report-icon">
                    <IndianRupee size={20} />
                  </div>
                </div>

                <h2>Not Available</h2>
                <p>Payment tracking is not connected.</p>

              </div>

              <div className="admin-report-card">

                <div className="admin-report-card-top">
                  <span>Total Bookings</span>

                  <div className="report-icon">
                    <CalendarCheck size={20} />
                  </div>
                </div>

                <h2>{totalBookings}</h2>
                <p>Bookings in selected period</p>

              </div>

              <div className="admin-report-card">

                <div className="admin-report-card-top">
                  <span>Completed Bookings</span>

                  <div className="report-icon">
                    <Activity size={20} />
                  </div>
                </div>

                <h2>{completedBookings}</h2>
                <p>Successfully completed</p>

              </div>

              <div className="admin-report-card">

                <div className="admin-report-card-top">
                  <span>Cancellation Rate</span>

                  <div className="report-icon">
                    <TrendingUp size={20} />
                  </div>
                </div>

                <h2>{cancellationRate}%</h2>
                <p>Booking cancellation rate</p>

              </div>

            </section>

            {/* Monthly Booking Chart */}
            <section className="admin-report-panel">

              <div className="admin-report-panel-heading">

                <div>
                  <h2>Booking Overview</h2>
                  <p>Monthly booking performance</p>
                </div>

                <span className="report-unit">
                  Total Bookings
                </span>

              </div>

              <div className="admin-report-chart">

                {monthlyBookings.map(item => (

                  <div
                    className="admin-report-bar-item"
                    key={item.month}
                  >

                    <span className="admin-report-bar-value">
                      {item.count}
                    </span>

                    <div className="admin-report-bar-track">

                      <div
                        className="admin-report-bar"
                        style={{
                          height: `${(item.count / maxBookings) * 100}%`
                        }}
                      />

                    </div>

                    <span className="admin-report-bar-label">
                      {item.month}
                    </span>

                  </div>

                ))}

              </div>

            </section>

            {/* Bottom Sections */}
            <section className="admin-reports-bottom">

              {/* Parking Statistics */}
              <div className="admin-report-panel">

                <div className="admin-report-panel-heading">

                  <div>
                    <h2>Parking Availability</h2>
                    <p>Current parking slot status</p>
                  </div>

                  <Car size={20} />

                </div>

                <div className="admin-report-locations">

                  <div className="admin-report-location">

                    <div className="location-info">
                      <strong>Available Slots</strong>
                      <span>{availableSlots} parking spaces</span>
                    </div>

                    <div className="location-progress">
                      <div
                        style={{
                          width: `${slots.length
                            ? (availableSlots / slots.length) * 100
                            : 0}%`
                        }}
                      />
                    </div>

                  </div>

                  <div className="admin-report-location">

                    <div className="location-info">
                      <strong>Occupied Slots</strong>
                      <span>{occupiedSlots} parking spaces</span>
                    </div>

                    <div className="location-progress">
                      <div
                        style={{
                          width: `${slots.length
                            ? (occupiedSlots / slots.length) * 100
                            : 0}%`
                        }}
                      />
                    </div>

                  </div>

                </div>

              </div>

              {/* Booking Status */}
              <div className="admin-report-panel">

                <div className="admin-report-panel-heading">
                  <div>
                    <h2>Booking Summary</h2>
                    <p>Reservation status breakdown</p>
                  </div>
                </div>

                <div className="admin-report-status">

                  <div>
                    <span className="status-dot completed-dot" />
                    <span>Completed</span>
                    <strong>{completedBookings}</strong>
                  </div>

                  <div>
                    <span className="status-dot active-dot" />
                    <span>Active</span>
                    <strong>{activeBookings}</strong>
                  </div>

                  <div>
                    <span className="status-dot cancelled-dot" />
                    <span>Cancelled</span>
                    <strong>{cancelledBookings}</strong>
                  </div>

                </div>

                <div className="admin-report-total">
                  <span>Total Reservations</span>
                  <strong>{totalBookings}</strong>
                </div>

              </div>

            </section>

          </>

        )}

        <footer className="admin-reports-footer">
          ParkEase Admin Analytics · Live Database Reports
        </footer>

      </main>

    </div>
  )
}

export default AdminReports