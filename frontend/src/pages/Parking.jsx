import { useState, useEffect } from 'react'

import {
  ParkingCircle,
  MapPin,
  CarFront,
  Bike,
  Truck,
  BusFront,
  ArrowLeft,
  Clock,
  IndianRupee,
  CheckCircle2,
  Navigation,
  Map,
  Zap
} from 'lucide-react'

import { Link } from 'react-router-dom'

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet'

import L from 'leaflet'

import 'leaflet/dist/leaflet.css'
import './Parking.css'


// Vehicle types and their parking price multipliers
const vehicleTypes = [
  { name: 'Bike', icon: Bike, multiplier: 0.5 },
  { name: 'Car', icon: CarFront, multiplier: 1 },
  { name: 'SUV', icon: CarFront, multiplier: 1.3 },
  { name: 'Auto Rickshaw', icon: CarFront, multiplier: 0.8 },
  { name: 'Mini Truck', icon: Truck, multiplier: 1.5 },
  { name: 'Heavy Truck', icon: Truck, multiplier: 2.2 },
  { name: 'Bus', icon: BusFront, multiplier: 2.5 },
  { name: 'Electric Car', icon: Zap, multiplier: 1.1 }
]


// Demonstration parking locations
const parkingLocations = [
  {
    id: 1,
    name: 'MG Road Parking',
    city: 'Bengaluru',
    address: 'MG Road, Bengaluru',
    lat: 12.9758,
    lng: 77.6066,
    slots: 12,
    price: 50,
    supportedVehicles: [
      'Bike', 'Car', 'SUV', 'Auto Rickshaw', 'Electric Car'
    ]
  },
  {
    id: 2,
    name: 'Brigade Road Parking',
    city: 'Bengaluru',
    address: 'Brigade Road, Bengaluru',
    lat: 12.9719,
    lng: 77.6011,
    slots: 8,
    price: 40,
    supportedVehicles: [
      'Bike', 'Car', 'Auto Rickshaw'
    ]
  },
  {
    id: 3,
    name: 'City Centre Parking',
    city: 'Mangaluru',
    address: 'K.S. Rao Road, Mangaluru',
    lat: 12.8700,
    lng: 74.8420,
    slots: 10,
    price: 40,
    supportedVehicles: [
      'Bike', 'Car', 'SUV', 'Auto Rickshaw',
      'Mini Truck', 'Electric Car'
    ]
  },
  {
    id: 4,
    name: 'Mysuru Palace Parking',
    city: 'Mysuru',
    address: 'Near Mysuru Palace',
    lat: 12.3052,
    lng: 76.6552,
    slots: 15,
    price: 30,
    supportedVehicles: [
      'Bike', 'Car', 'SUV', 'Auto Rickshaw',
      'Mini Truck', 'Heavy Truck', 'Bus', 'Electric Car'
    ]
  }
]


// Fix Leaflet marker icons in Vite
delete L.Icon.Default.prototype._getIconUrl

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',

  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',

  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
})


// Move map when city changes
function MapUpdater({ center }) {
  const map = useMap()

  useEffect(() => {
    map.flyTo(center, 14, {
      duration: 1.5
    })
  }, [center, map])

  return null
}


function Parking() {
  const [location, setLocation] = useState('Bengaluru')
  const [vehicle, setVehicle] = useState('Car')
  const [duration, setDuration] = useState(1)

  const [selectedSlot, setSelectedSlot] = useState(null)
  const [selectedParking, setSelectedParking] = useState(null)
  const [confirmed, setConfirmed] = useState(false)


  const cityCoordinates = {
    Bengaluru: [12.9716, 77.5946],
    Mangaluru: [12.9141, 74.8560],
    Mysuru: [12.2958, 76.6394]
  }


  // Filter parking locations by city and vehicle
  const cityParking = parkingLocations.filter(
    (parking) =>
      parking.city === location &&
      parking.supportedVehicles.includes(vehicle)
  )


  // Keep selected location valid after changing vehicle or city
  const activeParking =
    cityParking.find(
      (parking) => parking.id === selectedParking?.id
    ) || cityParking[0]


  // Get selected vehicle pricing
  const selectedVehicle = vehicleTypes.find(
    (item) => item.name === vehicle
  )

  const pricePerHour = activeParking
    ? Math.round(activeParking.price * selectedVehicle.multiplier)
    : 0

  const total = pricePerHour * duration


  // Demo slots
  const slots = Array.from(
    { length: 12 },
    (_, index) => `P-${String(index + 1).padStart(2, '0')}`
  )

  const occupiedSlots = ['P-02', 'P-05', 'P-08', 'P-11']


  const resetBooking = () => {
    setSelectedSlot(null)
    setConfirmed(false)
  }


  const handleCityChange = (city) => {
    setLocation(city)
    setSelectedParking(null)
    resetBooking()
  }


  const handleVehicleChange = (type) => {
    setVehicle(type)
    setSelectedParking(null)
    resetBooking()
  }


  const handleParkingSelect = (parking) => {
    setSelectedParking(parking)
    resetBooking()
  }


  const handleBooking = () => {
    if (!activeParking) {
      alert('No suitable parking location is available for this vehicle.')
      return
    }

    if (!selectedSlot) {
      alert('Please select a parking slot.')
      return
    }

    setConfirmed(true)
  }


  const openDirections = (parking) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${parking.lat},${parking.lng}`

    window.open(url, '_blank', 'noopener,noreferrer')
  }


  return (
    <div className="parking-page">

      {/* Header */}
      <header className="parking-header">

        <Link to="/" className="parking-brand">
          <ParkingCircle size={29} />
          Park<span>Ease</span>
        </Link>

        <Link to="/user-dashboard" className="back-dashboard">
          <ArrowLeft size={17} />
          Dashboard
        </Link>

      </header>


      <main className="parking-container">

        {/* Page Heading */}
        <div className="parking-title">
          <span>SMART PARKING</span>

          <h1>Find Your Parking Space</h1>

          <p>
            Find suitable parking spaces for bikes, cars,
            trucks, buses and more.
          </p>
        </div>


        {/* Selection Options */}
        <section className="parking-options">

          {/* City */}
          <div className="parking-field">

            <label>
              <MapPin size={17} />
              Select City
            </label>

            <select
              value={location}
              onChange={(e) => handleCityChange(e.target.value)}
            >
              <option>Bengaluru</option>
              <option>Mangaluru</option>
              <option>Mysuru</option>
            </select>

          </div>


          {/* Vehicle Selection */}
          <div className="parking-field vehicle-field">

            <label>
              <CarFront size={17} />
              Select Vehicle Type
            </label>

            <div className="vehicle-options">

              {vehicleTypes.map((item) => {
                const VehicleIcon = item.icon

                return (
                  <button
                    type="button"
                    key={item.name}
                    className={
                      vehicle === item.name
                        ? 'vehicle-active'
                        : ''
                    }
                    onClick={() => handleVehicleChange(item.name)}
                  >
                    <VehicleIcon size={19} />
                    {item.name}
                  </button>
                )
              })}

            </div>

          </div>


          {/* Duration */}
          <div className="parking-field">

            <label>
              <Clock size={17} />
              Parking Duration
            </label>

            <select
              value={duration}
              onChange={(e) => {
                setDuration(Number(e.target.value))
                setConfirmed(false)
              }}
            >
              <option value="1">1 Hour</option>
              <option value="2">2 Hours</option>
              <option value="3">3 Hours</option>
              <option value="4">4 Hours</option>
              <option value="5">5 Hours</option>
            </select>

          </div>

        </section>


        {/* Interactive Map */}
        <section className="parking-map-section">

          <div className="parking-map-heading">

            <div>
              <span>EXPLORE LOCATIONS</span>

              <h2>Parking Locations on Map</h2>

              <p>
                Find parking places suitable for your vehicle.
              </p>
            </div>

            <div className="map-heading-icon">
              <Map size={23} />
            </div>

          </div>


          <div className="parking-map">

            <MapContainer
              key={location}
              center={cityCoordinates[location]}
              zoom={14}
              scrollWheelZoom={true}
              style={{ height: '100%', width: '100%' }}
            >

              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />


              <MapUpdater center={cityCoordinates[location]} />


              {cityParking.map((parking) => (

                <Marker
                  key={parking.id}
                  position={[parking.lat, parking.lng]}
                  eventHandlers={{
                    click: () => handleParkingSelect(parking)
                  }}
                >

                  <Popup>

                    <strong>{parking.name}</strong>

                    <br />

                    Available slots: {parking.slots}

                    <br />

                    Vehicle: {vehicle}

                    <br />

                    ₹{Math.round(
                      parking.price * selectedVehicle.multiplier
                    )}/hour

                    <br />

                    <button
                      onClick={() => handleParkingSelect(parking)}
                    >
                      Select Parking
                    </button>

                  </Popup>

                </Marker>

              ))}

            </MapContainer>

          </div>


          <p className="map-note">
            <MapPin size={15} />
            Showing demonstration parking locations in {location}.
          </p>

        </section>


        {/* Available Parking Places */}
        <section className="nearby-parking-section">

          <div className="nearby-heading">

            <div>
              <h2>Available Parking Places</h2>

              <p>
                {cityParking.length} suitable locations for {vehicle}
                {' '}in {location}
              </p>
            </div>

          </div>


          {cityParking.length > 0 ? (

            <div className="nearby-parking-grid">

              {cityParking.map((parking) => (

                <div
                  className={`nearby-parking-card ${
                    activeParking?.id === parking.id
                      ? 'nearby-parking-active'
                      : ''
                  }`}
                  key={parking.id}
                >

                  <div className="nearby-card-top">

                    <div className="nearby-card-icon">
                      <ParkingCircle size={23} />
                    </div>

                    <span className="available-badge">
                      <CheckCircle2 size={13} />
                      Available
                    </span>

                  </div>


                  <h3>{parking.name}</h3>


                  <p className="nearby-address">
                    <MapPin size={14} />
                    {parking.address}
                  </p>


                  <div className="nearby-card-info">

                    <div>
                      <strong>{parking.slots}</strong>
                      <span>Available Slots</span>
                    </div>

                    <div>
                      <strong>
                        ₹{Math.round(
                          parking.price * selectedVehicle.multiplier
                        )}
                      </strong>
                      <span>Per Hour</span>
                    </div>

                  </div>


                  <div className="nearby-card-actions">

                    <button
                      className="view-map-btn"
                      onClick={() => handleParkingSelect(parking)}
                    >
                      <Map size={15} />
                      Select
                    </button>

                    <button
                      className="directions-btn"
                      onClick={() => openDirections(parking)}
                    >
                      <Navigation size={15} />
                      Directions
                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="no-parking-message">
              <ParkingCircle size={35} />

              <h3>No suitable parking found</h3>

              <p>
                There are currently no demonstration parking
                locations for {vehicle} in {location}.
                Try another city or vehicle type.
              </p>

            </div>

          )}

        </section>


        {/* Parking Slots */}
        {activeParking && (

          <section className="parking-selection">

            <div className="slot-heading">

              <div>
                <h2>Choose Your Parking Slot</h2>

                <p>{activeParking.name}</p>
              </div>


              <div className="slot-legend">

                <span>
                  <i className="legend-available"></i>
                  Available
                </span>

                <span>
                  <i className="legend-occupied"></i>
                  Occupied
                </span>

                <span>
                  <i className="legend-selected"></i>
                  Selected
                </span>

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

                    {(() => {
                      const VehicleIcon = selectedVehicle.icon
                      return <VehicleIcon size={25} />
                    })()}

                    <strong>{slot}</strong>

                    <small>
                      {occupied ? 'Occupied' : 'Available'}
                    </small>

                  </button>

                )
              })}

            </div>


            {/* Booking Summary */}
            <div className="parking-summary">

              <div>
                <span>Vehicle</span>
                <strong>{vehicle}</strong>
              </div>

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
                  <IndianRupee size={17} />
                  {total}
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

                  <p>
                    {vehicle} — {selectedSlot} at {activeParking.name}
                    {' '}— ₹{total}
                  </p>

                  <small>
                    Demo only. Actual booking requires backend integration.
                  </small>
                </div>

              </div>

            )}

          </section>

        )}


        <p className="parking-rate">
          Displayed prices and parking availability are demonstration data.
        </p>

      </main>

    </div>
  )
}

export default Parking