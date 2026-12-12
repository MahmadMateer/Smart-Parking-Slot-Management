import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Search,
  Eye,
  X,
  UserCheck,
  UserX
} from 'lucide-react'

import {
  getAdminUsers,
  getAdminUserStats,
  updateUserStatus,
  adminLogout
} from '../services/adminService'

import './AdminUsers.css'

function AdminUsers() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedUser, setSelectedUser] = useState(null)

  const [users, setUsers] = useState([])

  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    totalBookings: 0
  })

  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState('')

  // Fetch users and statistics from backend
  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError('')

      const [usersResponse, statsResponse] = await Promise.all([
        getAdminUsers(),
        getAdminUserStats()
      ])

      const usersData = usersResponse.users || []

      const formattedUsers = usersData.map(user => ({
        ...user,

        displayId:
          user.userId ||
          `USR${String(user.id).padStart(4, '0')}`,

        name: user.name || 'Unknown User',

        email: user.email || 'Not provided',

        status:
          user.status?.toUpperCase() === 'INACTIVE'
            ? 'Inactive'
            : 'Active',

        phone: user.phone || 'Not provided',

        city: user.city || 'Not provided',

        bookings: Number(user.bookings || 0)
      }))

      setUsers(formattedUsers)

      const statistics = statsResponse.stats || statsResponse

      setStats({
        totalUsers:
          statistics.totalUsers ?? formattedUsers.length,

        activeUsers:
          statistics.activeUsers ??
          formattedUsers.filter(user => user.status === 'Active').length,

        inactiveUsers:
          statistics.inactiveUsers ??
          formattedUsers.filter(user => user.status === 'Inactive').length,

        totalBookings:
          statistics.totalBookings ?? 0
      })

    } catch (err) {
      setError(err.message || 'Unable to load users.')
    } finally {
      setLoading(false)
    }
  }

  // Load data when page opens
  useEffect(() => {
    fetchUsers()
  }, [])

  // Activate or deactivate user
  const toggleStatus = async (user) => {
    try {
      setUpdating(true)
      setError('')

      const newStatus =
        user.status === 'Active'
          ? 'INACTIVE'
          : 'ACTIVE'

      await updateUserStatus(user.id, newStatus)

      setSelectedUser(null)

      await fetchUsers()

    } catch (err) {
      setError(err.message || 'Unable to update user status.')
    } finally {
      setUpdating(false)
    }
  }

  // Admin logout
  const handleLogout = () => {
    adminLogout()
    navigate('/login', { replace: true })
  }

  // Search and filter users
  const filteredUsers = users.filter(user => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText) ||
      user.displayId.toLowerCase().includes(searchText)

    const matchesFilter =
      filter === 'All' || user.status === filter

    return matchesSearch && matchesFilter
  })

  return (
    <div className="admin-users-layout">

      {/* Sidebar */}
      <aside className="admin-users-sidebar">

        <div className="admin-users-brand">
          <div className="admin-users-logo">P</div>
          <span>ParkEase</span>
        </div>

        <p className="admin-users-menu-label">ADMIN MENU</p>

        <nav className="admin-users-nav">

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

          <Link to="/admin-users" className="active">
            <Users size={19} />
            Users
          </Link>

          <a href="#" onClick={e => e.preventDefault()}>
            <BarChart3 size={19} />
            Reports
          </a>

          <a href="#" onClick={e => e.preventDefault()}>
            <Settings size={19} />
            Settings
          </a>

        </nav>

        <button
          type="button"
          className="admin-users-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="admin-users-main">

        {/* Header */}
        <header className="admin-users-header">

          <div>
            <h1>User Management</h1>
            <p>View and manage registered ParkEase customers.</p>
          </div>

          <div className="admin-users-profile">

            <div className="admin-users-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>System Admin</span>
            </div>

          </div>

        </header>

        {/* Error Message */}
        {error && (
          <div className="login-feedback login-error" role="alert">
            {error}
          </div>
        )}

        {/* Statistics */}
        <section className="admin-users-stats">

          <div className="admin-users-stat">
            <span>Total Users</span>
            <h2>{stats.totalUsers}</h2>
            <p>Registered customers</p>
          </div>

          <div className="admin-users-stat">
            <span>Active Users</span>
            <h2>{stats.activeUsers}</h2>
            <p>Accounts currently active</p>
          </div>

          <div className="admin-users-stat">
            <span>Inactive Users</span>
            <h2>{stats.inactiveUsers}</h2>
            <p>Accounts currently inactive</p>
          </div>

          <div className="admin-users-stat">
            <span>Total Bookings</span>
            <h2>{stats.totalBookings}</h2>
            <p>Bookings by all customers</p>
          </div>

        </section>

        {/* Users Table */}
        <section className="admin-users-content">

          <div className="admin-users-toolbar">

            <div>
              <h2>Registered Users</h2>
              <p>Manage customer accounts and information.</p>
            </div>

            <div className="admin-users-controls">

              {/* Search */}
              <div className="admin-users-search">

                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />

              </div>

              {/* Filter */}
              <select
                className="admin-users-filter"
                value={filter}
                onChange={e => setFilter(e.target.value)}
              >
                <option value="All">All Users</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

          </div>

          {/* Table */}
          <div className="admin-users-table-wrapper">

            <table className="admin-users-table">

              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Bookings</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="8" className="admin-users-empty">
                      Loading users...
                    </td>
                  </tr>

                ) : (

                  filteredUsers.map(user => (

                    <tr key={user.id}>

                      <td className="admin-user-id">
                        {user.displayId}
                      </td>

                      <td className="admin-user-name">
                        {user.name}
                      </td>

                      <td>{user.email}</td>

                      <td>{user.phone}</td>

                      <td>{user.city}</td>

                      <td>{user.bookings}</td>

                      <td>
                        <span
                          className={`admin-user-status ${user.status.toLowerCase()}`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td>

                        <button
                          type="button"
                          className="admin-user-view-btn"
                          onClick={() => setSelectedUser(user)}
                        >
                          <Eye size={16} />
                          View
                        </button>

                      </td>

                    </tr>

                  ))

                )}

                {!loading && filteredUsers.length === 0 && (

                  <tr>
                    <td colSpan="8" className="admin-users-empty">
                      No users found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>

        {/* User Details Modal */}
        {selectedUser && (

          <div className="admin-user-modal-overlay">

            <div className="admin-user-modal">

              <div className="admin-user-modal-header">

                <h2>User Details</h2>

                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  disabled={updating}
                >
                  <X size={20} />
                </button>

              </div>

              <div className="admin-user-details">

                <p>
                  <strong>User ID:</strong> {selectedUser.displayId}
                </p>

                <p>
                  <strong>Name:</strong> {selectedUser.name}
                </p>

                <p>
                  <strong>Email:</strong> {selectedUser.email}
                </p>

                <p>
                  <strong>Phone:</strong> {selectedUser.phone}
                </p>

                <p>
                  <strong>City:</strong> {selectedUser.city}
                </p>

                <p>
                  <strong>Total Bookings:</strong> {selectedUser.bookings}
                </p>

                <p>
                  <strong>Account Status:</strong> {selectedUser.status}
                </p>

              </div>

              {/* Account Status Button */}
              <button
                type="button"
                className={`admin-user-toggle-btn ${
                  selectedUser.status === 'Active'
                    ? 'deactivate'
                    : 'activate'
                }`}
                onClick={() => toggleStatus(selectedUser)}
                disabled={updating}
              >

                {updating ? (

                  'Updating...'

                ) : selectedUser.status === 'Active' ? (

                  <>
                    <UserX size={17} />
                    Deactivate Account
                  </>

                ) : (

                  <>
                    <UserCheck size={17} />
                    Activate Account
                  </>

                )}

              </button>

            </div>

          </div>

        )}

      </main>

    </div>
  )
}

export default AdminUsers