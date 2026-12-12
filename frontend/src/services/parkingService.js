import api from './api'

// Get all parking slots from Flask backend
export const getParkingSlots = async () => {
  return api('/slots')
}