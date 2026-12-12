import api from './api'

// Create a new parking booking
export const createBooking = async (bookingData) => {
  return api('/bookings', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  })
}

// Get all bookings
export const getBookings = async (userId) => {
  return api(`/bookings?userId=${userId}`)
}

// Cancel a booking
export const cancelBooking = async (bookingId) => {
  return api(`/bookings/${bookingId}/cancel`, {
    method: 'PATCH',
  })
}