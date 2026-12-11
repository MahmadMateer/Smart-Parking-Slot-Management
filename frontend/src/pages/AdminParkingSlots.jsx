import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Car,
  Users,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  MapPin
} from 'lucide-react'

import './AdminParkingSlots.css'

function AdminParkingSlots() {
  const [slots, setSlots] = useState([
    { id: 1, name: 'P-01', location: 'MG Road, Bengaluru', type: 'Car', price: 50, status: 'Available' },
    { id: 2, name: 'P-02', location: 'MG Road, Bengaluru', type: 'Car', price: 50, status: 'Occupied' },
    { id: 3, name: 'P-03', location: 'City Centre, Mangaluru', type: 'Bike', price: 25, status: 'Available' },
    { id: 4, name: 'P-04', location: 'City Centre, Mangaluru', type: 'Car', price: 50, status: 'Occupied' },
    { id: 5, name: 'P-05', location: 'Railway Station, Mysuru', type: 'Car', price: 50, status: 'Available' },
    { id: 6, name: 'P-06', location: 'Railway Station, Mysuru', type: 'Bike', price: 25, status: 'Available' }
  ])

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    name: '',
    location: '',
    type: 'Car',
    price: '',
    status: 'Available'
  })

  const availableCount = slots.filter(slot => slot.status === 'Available').length
  const occupiedCount = slots.filter(slot => slot.status === 'Occupied').length

  const filteredSlots = slots.filter(slot =>
    slot.name.toLowerCase().includes(search.toLowerCase()) ||
    slot.location.toLowerCase().includes(search.toLowerCase())
  )

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const openAddForm = () => {
    setEditingId(null)
    setForm({
      name: '',
      location: '',
      type: 'Car',
      price: '',
      status: 'Available'
    })
    setShowForm(true)
  }

  const openEditForm = (slot) => {
    setEditingId(slot.id)
    setForm({
      name: slot.name,
      location: slot.location,
      type: slot.type,
      price: slot.price,
      status: slot.status
    })
    setShowForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editingId) {
      setSlots(previous =>
        previous.map(slot =>
          slot.id === editingId
            ? { ...slot, ...form, price: Number(form.price) }
            : slot
        )
      )
    } else {
      const newSlot = {
        id: Date.now(),
        ...form,
        price: Number(form.price)
      }

      setSlots(previous => [...previous, newSlot])
    }

    setShowForm(false)
  }

  const deleteSlot = (id) => {
    if (window.confirm('Are you sure you want to delete this parking slot?')) {
      setSlots(previous => previous.filter(slot => slot.id !== id))
    }
  }

  const toggleStatus = (id) => {
    setSlots(previous =>
      previous.map(slot =>
        slot.id === id
          ? {
              ...slot,
              status: slot.status === 'Available' ? 'Occupied' : 'Available'
            }
          : slot
      )
    )
  }

  return (
    <div className="admin-slots-container">

      {/* Admin Sidebar */}
      <aside className="admin-slots-sidebar">

        <div className="admin-slots-logo">
          <div className="admin-slots-logo-icon">
            <Car size={24} />
          </div>
          <h2>Park<span>Ease</span></h2>
        </div>

        <p className="admin-slots-label">ADMIN MENU</p>

        <nav className="admin-slots-nav">

          <Link to="/admin-dashboard" className="admin-slots-link">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/admin-parking-slots" className="admin-slots-link active">
            <Car size={19} />
            Parking Slots
          </Link>

          <Link to="/admin-bookings" className="admin-slots-link">
            <CalendarDays size={19} />
            Bookings
          </Link>

          <Link to="/admin-users" className="admin-slots-link">
            <Users size={19} />
            Users
          </Link>

          <Link to="/admin-reports" className="admin-slots-link">
            <BarChart3 size={19} />
            Reports
          </Link>

          <Link to="/admin-settings" className="admin-slots-link">
            <Settings size={19} />
            Settings
          </Link>

        </nav>

        <div className="admin-slots-logout">
          <Link to="/" className="admin-slots-link">
            <LogOut size={19} />
            Logout
          </Link>
        </div>

      </aside>

      {/* Main Content */}
      <main className="admin-slots-main">

        <header className="admin-slots-header">
          <div>
            <h1>Parking Slots</h1>
            <p>Manage parking spaces and availability.</p>
          </div>

          <button className="add-slot-btn" onClick={openAddForm}>
            <Plus size={18} />
            Add New Slot
          </button>
        </header>

        {/* Statistics */}
        <section className="admin-slots-stats">

          <div className="admin-slot-stat-card">
            <div className="admin-slot-stat-icon">
              <Car size={22} />
            </div>
            <div>
              <p>Total Slots</p>
              <h2>{slots.length}</h2>
            </div>
          </div>

          <div className="admin-slot-stat-card">
            <div className="admin-slot-stat-icon available-icon">
              <Car size={22} />
            </div>
            <div>
              <p>Available Slots</p>
              <h2>{availableCount}</h2>
            </div>
          </div>

          <div className="admin-slot-stat-card">
            <div className="admin-slot-stat-icon occupied-icon">
              <Car size={22} />
            </div>
            <div>
              <p>Occupied Slots</p>
              <h2>{occupiedCount}</h2>
            </div>
          </div>

        </section>

        {/* Search and Table */}
        <section className="admin-slots-content">

          <div className="admin-slots-content-heading">
            <div>
              <h2>All Parking Slots</h2>
              <p>View and manage your registered parking spaces.</p>
            </div>

            <div className="admin-slots-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search slots or locations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="admin-slots-table-wrapper">
            <table className="admin-slots-table">

              <thead>
                <tr>
                  <th>Slot ID</th>
                  <th>Location</th>
                  <th>Vehicle Type</th>
                  <th>Price / Hour</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredSlots.length > 0 ? (
                  filteredSlots.map(slot => (
                    <tr key={slot.id}>
                      <td className="admin-slot-id">{slot.name}</td>

                      <td>
                        <div className="admin-slot-location">
                          <MapPin size={15} />
                          {slot.location}
                        </div>
                      </td>

                      <td>{slot.type}</td>

                      <td className="admin-slot-price">₹{slot.price}</td>

                      <td>
                        <button
                          className={`admin-slot-status ${
                            slot.status === 'Available'
                              ? 'slot-available'
                              : 'slot-occupied'
                          }`}
                          onClick={() => toggleStatus(slot.id)}
                          title="Click to change availability"
                        >
                          {slot.status}
                        </button>
                      </td>

                      <td>
                        <div className="admin-slot-actions">
                          <button
                            className="edit-slot-btn"
                            onClick={() => openEditForm(slot)}
                            title="Edit slot"
                          >
                            <Edit size={16} />
                          </button>

                          <button
                            className="delete-slot-btn"
                            onClick={() => deleteSlot(slot.id)}
                            title="Delete slot"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="admin-no-slots">
                      No parking slots found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </section>

        <footer className="admin-slots-footer">
          <p>© 2026 ParkEase. Admin Management Panel.</p>
          <p>Smart Parking Management System</p>
        </footer>

      </main>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="admin-slot-modal-overlay">

          <div className="admin-slot-modal">

            <div className="admin-slot-modal-header">
              <div>
                <h2>{editingId ? 'Edit Parking Slot' : 'Add New Slot'}</h2>
                <p>Enter the parking slot information below.</p>
              </div>

              <button
                className="close-slot-modal"
                onClick={() => setShowForm(false)}
                type="button"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Slot ID</label>
              <input
                type="text"
                name="name"
                placeholder="Example: P-07"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Parking Location</label>
              <input
                type="text"
                name="location"
                placeholder="Example: MG Road, Bengaluru"
                value={form.location}
                onChange={handleChange}
                required
              />

              <label>Vehicle Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
              </select>

              <label>Price Per Hour (₹)</label>
              <input
                type="number"
                name="price"
                placeholder="Enter price"
                min="1"
                value={form.price}
                onChange={handleChange}
                required
              />

              <label>Availability Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
              </select>

              <div className="admin-slot-modal-actions">
                <button
                  type="button"
                  className="cancel-slot-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-slot-btn">
                  {editingId ? 'Update Slot' : 'Add Slot'}
                </button>
              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  )
}

export default AdminParkingSlots