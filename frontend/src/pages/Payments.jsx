import { useEffect, useState } from 'react'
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
  ArrowLeft,
  RefreshCw
} from 'lucide-react'

import { getUserPayments } from '../services/paymentService'
import './Payments.css'

function Payments() {
  const [payments, setPayments] = useState([])
  const [totalSpent, setTotalSpent] = useState(0)
  const [successfulPayments, setSuccessfulPayments] = useState(0)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const loadPayments = async () => {
    if (!user?.id) {
      setErrorMessage('Please log in to view your payments.')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setErrorMessage('')

      const response = await getUserPayments(user.id)

      setPayments(response.payments || [])
      setTotalSpent(response.totalSpent || 0)
      setSuccessfulPayments(response.successfulPayments || 0)
    } catch (error) {
      setErrorMessage(error.message || 'Unable to load payments.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPayments()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    window.location.href = '/login'
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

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
          <button
            className="sidebar-link logout-link"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      {/* Main Content */}
      <main className="payments-main">

        <header className="payments-header">
          <div>
            <h1>Payments</h1>
            <p>Track your parking payments and transactions.</p>
          </div>

          <div className="payments-header-actions">
            <button
              className="payments-refresh-btn"
              onClick={loadPayments}
              disabled={loading}
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <Link to="/user-dashboard" className="payments-back-btn">
              <ArrowLeft size={17} />
              Dashboard
            </Link>
          </div>
        </header>

        {/* Payment Statistics */}
        <section className="payment-stats">

          <div className="payment-stat-card">
            <div className="payment-stat-icon">
              <Wallet size={23} />
            </div>
            <div>
              <p>Total Amount Spent</p>
              <h2>₹{totalSpent.toLocaleString('en-IN')}</h2>
              <span>Successful payments</span>
            </div>
          </div>

          <div className="payment-stat-card">
            <div className="payment-stat-icon">
              <CheckCircle size={23} />
            </div>
            <div>
              <p>Successful Payments</p>
              <h2>{String(successfulPayments).padStart(2, '0')}</h2>
              <span>Payments completed</span>
            </div>
          </div>

          <div className="payment-stat-card">
            <div className="payment-stat-icon">
              <CreditCard size={23} />
            </div>
            <div>
              <p>Payment Methods</p>
              <h2>
                {new Set(
                  payments
                    .filter(p => p.status === 'SUCCESSFUL')
                    .map(p => p.method)
                ).size}
              </h2>
              <span>Methods used</span>
            </div>
          </div>

        </section>

        {/* Payment History */}
        <section className="payment-history">

          <div className="payment-history-heading">
            <div>
              <h2>Transaction History</h2>
              <p>Your actual payment records.</p>
            </div>
          </div>

          <div className="payment-table-wrapper">
            <table className="payment-table">

              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Booking ID</th>
                  <th>Date</th>
                  <th>Method</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="6">Loading payments...</td>
                  </tr>
                ) : errorMessage ? (
                  <tr>
                    <td colSpan="6">{errorMessage}</td>
                  </tr>
                ) : payments.length === 0 ? (
                  <tr>
                    <td colSpan="6">
                      No payment records found.
                    </td>
                  </tr>
                ) : (
                  payments.map(payment => (
                    <tr key={payment.id}>
                      <td className="transaction-id">
                        {payment.transactionId}
                      </td>

                      <td>{payment.bookingId}</td>

                      <td>{formatDate(payment.date)}</td>

                      <td>{payment.method}</td>

                      <td className="payment-amount">
                        ₹{payment.amount}
                      </td>

                      <td>
                        <span className="payment-success">
                          <CheckCircle size={14} />
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}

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
              Payment records are retrieved from the ParkEase database.
              The current system uses demo payment records and does not
              process real transactions.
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