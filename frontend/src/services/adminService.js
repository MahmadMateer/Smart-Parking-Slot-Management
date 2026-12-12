import api from './api'

// Admin login
export const adminLogin = async (credentials) => {
  const response = await api('/admin/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })

  if (response.token) {
    localStorage.setItem('token', response.token)
    localStorage.setItem('admin', JSON.stringify(response.admin))
  }

  return response
}

// Get all registered users
export const getAdminUsers = async () => {
  return api('/admin/users')
}

// Get user statistics
export const getAdminUserStats = async () => {
  return api('/admin/users/stats')
}

// Activate or deactivate a user
export const updateUserStatus = async (userId, status) => {
  return api(`/admin/users/${userId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

// Get all customer bookings
export const getAdminBookings = async () => {
  return api('/admin/bookings')
}

// Update booking status
export const updateAdminBookingStatus = async (bookingId, status) => {
  return api(`/admin/bookings/${bookingId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

// Admin logout
export const adminLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('admin')
}