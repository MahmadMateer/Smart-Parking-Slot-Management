import api from './api'

// Login user or admin
export const loginUser = async (credentials) => {
  return api('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  })
}

// Register a new user
export const registerUser = async (userData) => {
  return api('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  })
}

// Logout
export const logoutUser = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}