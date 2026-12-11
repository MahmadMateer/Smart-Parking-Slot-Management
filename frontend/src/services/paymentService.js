import api from './api'

// Get payment history for a particular user
export const getUserPayments = async (userId) => {
  return api(`/payments?userId=${userId}`)
}

// Record a demo payment
export const createPayment = async (paymentData) => {
  return api('/payments', {
    method: 'POST',
    body: JSON.stringify(paymentData),
  })
}

// Get all payments (Admin)
export const getAdminPayments = async () => {
  return api('/admin/payments')
}

// Get revenue statistics (Admin)
export const getAdminRevenue = async () => {
  return api('/admin/revenue')
}