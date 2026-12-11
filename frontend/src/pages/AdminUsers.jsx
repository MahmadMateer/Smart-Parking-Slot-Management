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
  Eye,
  X,
  UserCheck,
  UserX
} from 'lucide-react'

import './AdminUsers.css'

function AdminUsers() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedUser, setSelectedUser] = useState(null)

  const [users, setUsers] = useState([
    {
      id: 'USR1001',
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      phone: '9876543210',
      city: 'Bengaluru',
      bookings: 12,
      status: 'Active'
    },
    {
      id: 'USR1002',
      name: 'Priya Nair',
      email: 'priya@gmail.com',
      phone: '9876543211',
      city: 'Mangaluru',
      bookings: 8,
      status: 'Active'
    },
    {
      id: 'USR1003',
      name: 'Arjun Kumar',
      email: 'arjun@gmail.com',
      phone: '9876543212',
      city: 'Mysuru',
      bookings: 5,
      status: 'Inactive'
    },
    {
      id: 'USR1004',
      name: 'Sneha Rao',
      email: 'sneha@gmail.com',
      phone: '9876543213',
      city: 'Bengaluru',
      bookings: 15,
      status: 'Active'
    },
    {
      id: 'USR1005',
      name: 'Kiran Shetty',
      email: 'kiran@gmail.com',
      phone: '9876543214',
      city: 'Mangaluru',
      bookings: 3,
      status: 'Active'
    },
    {
      id: 'USR1006',
      name: 'Ananya Patil',
      email: 'ananya@gmail.com',
      phone: '9876543215',
      city: 'Hubballi',
      bookings: 0,
      status: 'Inactive'
    }
  ])

  // Activate or deactivate a user account
  const toggleStatus = (id) => {
    setUsers(previous =>
      previous.map(user =>
        user.id === id
          ? {
              ...user,
              status: user.status === 'Active' ? 'Inactive' : 'Active'
            }
          : user
      )
    )

    setSelectedUser(null)
  }

  // Search and filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.id.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || user.status === filter

    return matchesSearch && matchesFilter
  })

  const activeUsers = users.filter(user => user.status === 'Active').length
  const inactiveUsers = users.filter(user => user.status === 'Inactive').length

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

          <a href="#">
            <BarChart3 size={19} />
            Reports
          </a>

          <a href="#">
            <Settings size={19} />
            Settings
          </a>

        </nav>

        <Link to="/login" className="admin-users-logout">
          <LogOut size={19} />
          Logout
        </Link>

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

        {/* Statistics */}
        <section className="admin-users-stats">

          <div className="admin-users-stat">
            <span>Total Users</span>
            <h2>{users.length}</h2>
            <p>Registered customers</p>
          </div>

          <div className="admin-users-stat">
            <span>Active Users</span>
            <h2>{activeUsers}</h2>
            <p>Accounts currently active</p>
          </div>

          <div className="admin-users-stat">
            <span>Inactive Users</span>
            <h2>{inactiveUsers}</h2>
            <p>Accounts currently inactive</p>
          </div>

          <div className="admin-users-stat">
            <span>Total Bookings</span>
            <h2>
              {users.reduce((total, user) => total + user.bookings, 0)}
            </h2>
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

              <div className="admin-users-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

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

                {filteredUsers.map(user => (

                  <tr key={user.id}>

                    <td className="admin-user-id">{user.id}</td>

                    <td className="admin-user-name">{user.name}</td>

                    <td>{user.email}</td>

                    <td>{user.phone}</td>

                    <td>{user.city}</td>

                    <td>{user.bookings}</td>

                    <td>
                      <span className={`admin-user-status ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="admin-user-view-btn"
                        onClick={() => setSelectedUser(user)}
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>

                  </tr>

                ))}

                {filteredUsers.length === 0 && (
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

                <button onClick={() => setSelectedUser(null)}>
                  <X size={20} />
                </button>

              </div>

              <div className="admin-user-details">

                <p><strong>User ID:</strong> {selectedUser.id}</p>
                <p><strong>Name:</strong> {selectedUser.name}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Phone:</strong> {selectedUser.phone}</p>
                <p><strong>City:</strong> {selectedUser.city}</p>
                <p><strong>Total Bookings:</strong> {selectedUser.bookings}</p>
                <p><strong>Account Status:</strong> {selectedUser.status}</p>

              </div>

              <button
                className={`admin-user-toggle-btn ${
                  selectedUser.status === 'Active' ? 'deactivate' : 'activate'
                }`}
                onClick={() => toggleStatus(selectedUser.id)}
              >
                {selectedUser.status === 'Active'
                  ? <><UserX size={17} /> Deactivate Account</>
                  : <><UserCheck size={17} /> Activate Account</>
                }
              </button>

            </div>

          </div>

        )}

      </main>

    </div>
  )
}

export default AdminUsers