import { useState } from 'react'
import {
  ParkingCircle, MapPin, CarFront, Bike,
  ArrowLeft, Clock, IndianRupee, CheckCircle2
} from 'lucide-react'
import { Link } from 'react-router-dom'
import './Parking.css'

function Parking() {
  const [location, setLocation] = useState('Bengaluru')
  const [vehicle, setVehicle] = useState('Car')
  const [duration, setDuration] = useState(1)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  const slots = [
    'P-01', 'P-02', 'P-03', 'P-04',
    'P-05', 'P-06', 'P-07', 'P-08',
    'P-09', 'P-10', 'P-11', 'P-12'
  ]

  const occupiedSlots = ['P-02', 'P-05', 'P-08', 'P-11']
  const price = vehicle === 'Car' ? 50 : 25
  const total = price * duration

  const handleBooking = () => {
    if (!selectedSlot) {
      alert('Please select a parking slot.')
      return
    }

    setConfirmed(true)
  }

  return (
    <div className="parking-page">

      <header className="parking-header">
        <Link to="/" className="parking-brand">
          <ParkingCircle size={29} />
          Park<span>Ease</span>
        </Link>
        <Link to="/user-dashboard" className="back-dashboard">
          <ArrowLeft size={17} /> Dashboard
        </Link>
      </header>

      <main className="parking-container">

        <div className="parking-title">
          <span>SMART PARKING</span>
          <h1>Find Your Parking Space</h1>
          <p>Select your location, vehicle and preferred parking slot.</p>
        </div>

        <section className="parking-options">

          <div className="parking-field">
            <label><MapPin size={17} /> Select Location</label>
            <select value={location}
              onChange={(e) => {
                setLocation(e.target.value)
                setSelectedSlot(null)
                setConfirmed(false)
              }}>
              <option>Bengaluru</option>
              <option>Mangaluru</option>
              <option>Mysuru</option>
            </select>
          </div>

          <div className="parking-field">
            <label><CarFront size={17} /> Vehicle Type</label>
            <div className="vehicle-options">
              <button
                className={vehicle === 'Car' ? 'vehicle-active' : ''}
                onClick={() => {
                  setVehicle('Car')
                  setSelectedSlot(null)
                  setConfirmed(false)
                }}>
                <CarFront size={20} /> Car
              </button>

              <button
                className={vehicle === 'Bike' ? 'vehicle-active' : ''}
                onClick={() => {
                  setVehicle('Bike')
                  setSelectedSlot(null)
                  setConfirmed(false)
                }}>
                <Bike size={20} /> Bike
              </button>
            </div>
          </div>

          <div className="parking-field">
            <label><Clock size={17} /> Duration</label>
            <select value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}>
              <option value="1">1 Hour</option>
              <option value="2">2 Hours</option>
              <option value="3">3 Hours</option>
              <option value="4">4 Hours</option>
              <option value="5">5 Hours</option>
            </select>
          </div>

        </section>

        <section className="parking-selection">

          <div className="slot-heading">
            <div>
              <h2>Choose Your Slot</h2>
              <p>{location} Parking Area</p>
            </div>

            <div className="slot-legend">
              <span><i className="legend-available"></i> Available</span>
              <span><i className="legend-occupied"></i> Occupied</span>
              <span><i className="legend-selected"></i> Selected</span>
            </div>
          </div>

          <div className="parking-grid">
            {slots.map((slot) => {
              const occupied = occupiedSlots.includes(slot)

              return (
                <button
                  key={slot}
                  disabled={occupied}
                  onClick={() => {
                    setSelectedSlot(slot)
                    setConfirmed(false)
                  }}
                  className={`parking-slot
                    ${occupied ? 'slot-occupied' : ''}
                    ${selectedSlot === slot ? 'slot-selected' : ''}`}
                >
                  <CarFront size={25} />
                  <strong>{slot}</strong>
                  <small>{occupied ? 'Occupied' : 'Available'}</small>
                </button>
              )
            })}
          </div>

          <div className="parking-summary">
            <div>
              <span>Selected Slot</span>
              <strong>{selectedSlot || 'Not selected'}</strong>
            </div>

            <div>
              <span>Duration</span>
              <strong>{duration} Hour(s)</strong>
            </div>

            <div>
              <span>Estimated Amount</span>
              <strong className="parking-price">
                <IndianRupee size={17} /> {total}
              </strong>
            </div>

            <button onClick={handleBooking}>
              Confirm Booking
            </button>
          </div>

          {confirmed && (
            <div className="booking-success">
              <CheckCircle2 size={22} />
              <div>
                <strong>Booking request created!</strong>
                <p>{selectedSlot} at {location} — ₹{total}</p>
                <small>Demo only. Actual booking requires backend integration.</small>
              </div>
            </div>
          )}

        </section>

        <p className="parking-rate">
          Car: ₹50/hour &nbsp; | &nbsp; Bike: ₹25/hour
        </p>

      </main>
    </div>
  )
}

export default Parking