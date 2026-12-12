import {
  ParkingCircle,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Clock,
  CarFront,
  Menu,
  X,
  CheckCircle2,
  Zap,
} from 'lucide-react'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import './App.css'

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">

        <a
          href="#home"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <div className="brand-icon">
            <ParkingCircle size={28} />
          </div>

          <span>
            Park<span className="gold">Ease</span>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>

          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>

          <a
            href="#features"
            onClick={() => setMenuOpen(false)}
          >
            Features
          </a>

          <a
            href="#how-it-works"
            onClick={() => setMenuOpen(false)}
          >
            How It Works
          </a>

          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>

        </div>

        <div className="nav-actions">

          <button
            className="login-btn"
            onClick={() => navigate('/login')}
          >
            Login
          </button>

          <button
            className="register-btn"
            onClick={() => navigate('/register')}
          >
            Get Started <ArrowRight size={16} />
          </button>

        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">

        <div className="hero-content">

          <div className="hero-tag">
            <span></span>
            THE FUTURE OF SMART PARKING
          </div>

          <h1>
            Your Parking.
            <br />
            <span>Made Effortless.</span>
          </h1>

          <p className="hero-description">
            Discover available parking spaces, reserve your
            preferred slot and enjoy a smooth parking experience.
            Smart technology for smarter cities.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate('/parking')}
            >
              Find Parking <ArrowRight size={18} />
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate('/login')}
            >
              Explore Platform
            </button>

          </div>

          <div className="trust-info">
            <ShieldCheck size={19} />
            <span>
              Smart, convenient and secure parking management
            </span>
          </div>

        </div>

        {/* PARKING DASHBOARD PREVIEW */}
        <div className="hero-visual">

          <div className="parking-card">

            <div className="parking-card-header">

              <div>
                <span className="small-label">
                  PARKING OVERVIEW
                </span>

                <h3>Parking Availability</h3>
              </div>

              <span className="live-badge">
                <span></span> LIVE
              </span>

            </div>

            <div className="availability-box">

              <div>
                <h2>24</h2>
                <p>Available Slots</p>
              </div>

              <div className="availability-divider"></div>

              <div>
                <h2>40</h2>
                <p>Total Slots</p>
              </div>

              <div className="availability-icon">
                <ParkingCircle size={27} />
              </div>

            </div>

            <div className="parking-map">

              <div className="parking-row">

                <div className="slot available">
                  <CarFront size={27} />
                  <span>A1</span>
                </div>

                <div className="slot occupied">
                  <CarFront size={27} />
                  <span>A2</span>
                </div>

                <div className="slot available">
                  <CarFront size={27} />
                  <span>A3</span>
                </div>

              </div>

              <div className="parking-road">
                <span>DRIVING LANE</span>
              </div>

              <div className="parking-row">

                <div className="slot occupied">
                  <CarFront size={27} />
                  <span>B1</span>
                </div>

                <div className="slot selected">
                  <CarFront size={27} />
                  <span>B2</span>
                  <small>SELECTED</small>
                </div>

                <div className="slot available">
                  <CarFront size={27} />
                  <span>B3</span>
                </div>

              </div>

            </div>

            <div className="parking-legend">
              <span>
                <i className="green-dot"></i> Available
              </span>

              <span>
                <i className="red-dot"></i> Occupied
              </span>

              <span>
                <i className="blue-dot"></i> Selected
              </span>
            </div>

            <div className="booking-preview">

              <div className="booking-icon">
                <MapPin size={21} />
              </div>

              <div>
                <strong>Slot B2 Selected</strong>
                <p>Ready for reservation</p>
              </div>

              <CheckCircle2 className="booking-check" />

            </div>

          </div>

          <div className="floating-card">

            <div className="floating-icon">
              <Zap size={20} />
            </div>

            <div>
              <strong>Quick Booking</strong>
              <p>Save your valuable time</p>
            </div>

          </div>

        </div>

      </section>

      {/* PROCESS SECTION */}
      <section className="process-section">

        <div className="process-item">
          <span>01</span>
          <p>Find Parking</p>
        </div>

        <div className="process-item">
          <span>02</span>
          <p>Select Your Slot</p>
        </div>

        <div className="process-item">
          <span>03</span>
          <p>Confirm Booking</p>
        </div>

        <div className="process-item">
          <span>04</span>
          <p>Park Your Vehicle</p>
        </div>

      </section>

      {/* FEATURES SECTION */}
      <section className="features-section" id="features">

        <div className="section-heading">

          <span className="section-tag">
            WHY CHOOSE PARKEASE?
          </span>

          <h2>
            Parking, <span>Reimagined.</span>
          </h2>

          <p>
            A smarter platform designed to make parking simple,
            efficient and convenient.
          </p>

        </div>

        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              <MapPin />
            </div>

            <h3>Find Nearby Parking</h3>

            <p>
              Discover parking locations and identify suitable
              spaces with ease.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <Clock />
            </div>

            <h3>Save Your Time</h3>

            <p>
              Check parking availability and reserve a space
              before reaching your destination.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <ShieldCheck />
            </div>

            <h3>Secure Reservations</h3>

            <p>
              Manage your parking reservations through a
              reliable and user-friendly platform.
            </p>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">

        <div className="section-heading">

          <span className="section-tag">
            FOUR SIMPLE STEPS
          </span>

          <h2>
            How It <span>Works.</span>
          </h2>

          <p>
            From searching to parking, everything is made simple.
          </p>

        </div>

        <div className="steps-grid">

          <div className="step-card">
            <span>01</span>
            <h3>Create Account</h3>
            <p>Register and access your personal dashboard.</p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Choose Location</h3>
            <p>Find a suitable parking location near you.</p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Reserve a Slot</h3>
            <p>Select an available slot and confirm your booking.</p>
          </div>

          <div className="step-card">
            <span>04</span>
            <h3>Enjoy Easy Parking</h3>
            <p>Visit the location and park your vehicle.</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer" id="about">

        <a href="#home" className="brand footer-brand">

          <div className="brand-icon">
            <ParkingCircle size={26} />
          </div>

          <span>
            Park<span className="gold">Ease</span>
          </span>

        </a>

        <p>
          Intelligent parking management for a smarter tomorrow.
        </p>

        <div className="footer-line"></div>

        <span className="copyright">
          © 2026 ParkEase | Smart Parking Slot Management System
        </span>

      </footer>

    </div>
  )
}

export default Home