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
  Wallet,
  CheckCircle,
  Download,
  ArrowLeft
} from 'lucide-react'

import './Payments.css'

function Payments() {
  const payments = [
    {
      id: 'TXN2026001',
      booking: 'PK2026001',
      location: 'MG Road, Bengaluru',
      date: '10 Dec 2026',
      method: 'UPI',
      amount: 150,
      status: 'Successful'
    },
    {
      id: 'TXN2026002',
      booking: 'PK2026002',
      location: 'City Centre, Mangaluru',
      date: '12 Dec 2026',
      method: 'Credit Card',
      amount: 50,
      status: 'Successful'
    },
    {
      id: 'TXN2026003',
      booking: 'PK2026003',
      location: 'Railway Station, Mysuru',
      date: '08 Dec 2026',
      method: 'UPI',
      amount: 200,
      status: 'Successful'
    }
  ]

  return (
    <div className="payments-container">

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

          <Link to="/payments" className="sidebar-link active">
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
      <main className="payments-main">

        <header className="payments-header">
          <div>
            <h1>Payments</h1>
            <p>Track your parking payments and transactions.</p>
          </div>

          <Link to="/user-dashboard" className="payments-back-btn">
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </header>

        {/* Payment Statistics */}
        <section className="payment-stats">

          <div className="payment-stat-card">
            <div className="payment-stat-icon">
              <Wallet size={23} />
            </div>
            <div>
              <p>Total Amount Spent</p>
              <h2>₹400</h2>
              <span>Across all bookings</span>
            </div>
          </div>

          <div className="payment-stat-card">
            <div className="payment-stat-icon">
              <CheckCircle size={23} />
            </div>
            <div>
              <p>Successful Payments</p>
              <h2>03</h2>
              <span>Payments completed</span>
            </div>
          </div>

          <div className="payment-stat-card">
            <div className="payment-stat-icon">
              <CreditCard size={23} />
            </div>
            <div>
              <p>Payment Methods</p>
              <h2>02</h2>
              <span>UPI and Credit Card</span>
            </div>
          </div>

        </section>

        {/* Payment History */}
        <section className="payment-history">

          <div className="payment-history-heading">
            <div>
              <h2>Transaction History</h2>
              <p>Your recent parking payment records.</p>
            </div>
          </div>

          <div className="payment-table-wrapper">
            <table className="payment-table">

              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Booking ID</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Method</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="transaction-id">{payment.id}</td>
                    <td>{payment.booking}</td>
                    <td>{payment.location}</td>
                    <td>{payment.date}</td>
                    <td>{payment.method}</td>
                    <td className="payment-amount">₹{payment.amount}</td>
                    <td>
                      <span className="payment-success">
                        <CheckCircle size={14} />
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </section>

        {/* Payment Information */}
        <section className="payment-information">
          <div className="payment-information-icon">
            <CreditCard size={25} />
          </div>

          <div>
            <h3>Secure Payment Experience</h3>
            <p>
              Your payment information is displayed securely.
              Online payment gateway integration will be added later.
            </p>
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

export default Payments