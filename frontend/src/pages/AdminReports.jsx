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
  IndianRupee,
  TrendingUp,
  MapPin,
  Download,
  Activity
} from 'lucide-react'

import './AdminReports.css'

function AdminReports() {
  const [period, setPeriod] = useState('This Month')

  const monthlyRevenue = [
    { month: 'Jul', amount: 35 },
    { month: 'Aug', amount: 48 },
    { month: 'Sep', amount: 42 },
    { month: 'Oct', amount: 65 },
    { month: 'Nov', amount: 55 },
    { month: 'Dec', amount: 82 }
  ]

  const locations = [
    { name: 'MG Road, Bengaluru', bookings: 420, percentage: 85 },
    { name: 'City Centre, Mangaluru', bookings: 310, percentage: 65 },
    { name: 'Railway Station, Mysuru', bookings: 250, percentage: 52 },
    { name: 'Commercial Street, Bengaluru', bookings: 180, percentage: 38 }
  ]

  const maxRevenue = Math.max(...monthlyRevenue.map(item => item.amount))

  const handleDownload = () => {
    const report = [
      ['ParkEase Monthly Report'],
      ['Period', period],
      ['Total Revenue', '₹48,650'],
      ['Total Bookings', '1250'],
      ['Completed Bookings', '980'],
      ['Cancelled Bookings', '85'],
      [],
      ['Location', 'Bookings'],
      ...locations.map(location => [location.name, location.bookings])
    ]

    const csv = report
      .map(row => row.map(value => `"${value ?? ''}"`).join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'ParkEase-Report.csv'
    link.click()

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

          <a href="#">
            <Settings size={19} />
            Settings
          </a>

        </nav>

        <Link to="/login" className="admin-reports-logout">
          <LogOut size={19} />
          Logout
        </Link>

      </aside>

      {/* Main Content */}
      <main className="admin-reports-main">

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

            <button onClick={handleDownload}>
              <Download size={17} />
              Export Report
            </button>

          </div>

        </header>

        {/* Statistics */}
        <section className="admin-reports-stats">

          <div className="admin-report-card">
            <div className="admin-report-card-top">
              <span>Total Revenue</span>
              <div className="report-icon">
                <IndianRupee size={20} />
              </div>
            </div>
            <h2>₹48,650</h2>
            <p><TrendingUp size={14} /> Revenue overview</p>
          </div>

          <div className="admin-report-card">
            <div className="admin-report-card-top">
              <span>Total Bookings</span>
              <div className="report-icon">
                <CalendarCheck size={20} />
              </div>
            </div>
            <h2>1,250</h2>
            <p><TrendingUp size={14} /> Booking overview</p>
          </div>

          <div className="admin-report-card">
            <div className="admin-report-card-top">
              <span>Completed Bookings</span>
              <div className="report-icon">
                <Activity size={20} />
              </div>
            </div>
            <h2>980</h2>
            <p>Successfully completed</p>
          </div>

          <div className="admin-report-card">
            <div className="admin-report-card-top">
              <span>Cancellation Rate</span>
              <div className="report-icon">
                <TrendingUp size={20} />
              </div>
            </div>
            <h2>6.8%</h2>
            <p>Booking cancellation overview</p>
          </div>

        </section>

        {/* Revenue Chart */}
        <section className="admin-report-panel">

          <div className="admin-report-panel-heading">
            <div>
              <h2>Revenue Overview</h2>
              <p>Monthly revenue performance</p>
            </div>

            <span className="report-unit">Amount in thousands (₹)</span>
          </div>

          <div className="admin-report-chart">

            {monthlyRevenue.map(item => (

              <div className="admin-report-bar-item" key={item.month}>

                <span className="admin-report-bar-value">
                  ₹{item.amount}K
                </span>

                <div className="admin-report-bar-track">
                  <div
                    className="admin-report-bar"
                    style={{
                      height: `${(item.amount / maxRevenue) * 100}%`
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

          {/* Popular Locations */}
          <div className="admin-report-panel">

            <div className="admin-report-panel-heading">
              <div>
                <h2>Popular Locations</h2>
                <p>Parking demand by location</p>
              </div>
              <MapPin size={20} />
            </div>

            <div className="admin-report-locations">

              {locations.map(location => (

                <div className="admin-report-location" key={location.name}>

                  <div className="location-info">
                    <strong>{location.name}</strong>
                    <span>{location.bookings} bookings</span>
                  </div>

                  <div className="location-progress">
                    <div
                      style={{ width: `${location.percentage}%` }}
                    />
                  </div>

                </div>

              ))}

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
                <strong>980</strong>
              </div>

              <div>
                <span className="status-dot active-dot" />
                <span>Active</span>
                <strong>185</strong>
              </div>

              <div>
                <span className="status-dot cancelled-dot" />
                <span>Cancelled</span>
                <strong>85</strong>
              </div>

            </div>

            <div className="admin-report-total">
              <span>Total Reservations</span>
              <strong>1,250</strong>
            </div>

          </div>

        </section>

        <footer className="admin-reports-footer">
          ParkEase Admin Analytics · Demonstration Data
        </footer>

      </main>

    </div>
  )
}

export default AdminReports