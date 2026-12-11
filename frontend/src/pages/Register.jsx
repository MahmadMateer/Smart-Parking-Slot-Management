import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ParkingCircle,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react'

import './Register.css'

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })

    setError('')
    setMessage('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

    if (form.name.trim().length < 3) {
      setError('Please enter your full name.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError('Enter a valid 10-digit Indian mobile number.')
      return
    }

    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/.test(form.password)) {
      setError('Password must include uppercase, lowercase and a number.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setMessage(
      'Your registration form is ready. Backend registration will be connected when the API is available.'
    )
  }

  return (
    <div className="register-page">

      {/* BRAND */}
      <Link to="/" className="register-brand">
        <ParkingCircle size={30} />
        <span>Park<span>Ease</span></span>
      </Link>

      {/* REGISTER CARD */}
      <div className="register-card">

        <div className="register-heading">
          <span className="register-tag">JOIN PARKEASE</span>
          <h1>Create Account</h1>
          <p>
            Create your account and make parking effortless.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* FULL NAME */}
          <label htmlFor="register-name">Full Name</label>

          <div className="register-input">
            <User size={19} />

            <input
              id="register-name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          {/* EMAIL */}
          <label htmlFor="register-email">Email Address</label>

          <div className="register-input">
            <Mail size={19} />

            <input
              id="register-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          {/* PHONE */}
          <label htmlFor="register-phone">Phone Number</label>

          <div className="register-input">
            <Phone size={19} />

            <input
              id="register-phone"
              type="tel"
              name="phone"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange}
              maxLength={10}
              inputMode="numeric"
              autoComplete="tel"
              required
            />
          </div>

          {/* PASSWORD */}
          <label htmlFor="register-password">Password</label>

          <div className="register-input">
            <Lock size={19} />

            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="register-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* CONFIRM PASSWORD */}
          <label htmlFor="register-confirm-password">
            Confirm Password
          </label>

          <div className="register-input">
            <Lock size={19} />

            <input
              id="register-confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="register-password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={
                showConfirmPassword ? 'Hide password' : 'Show password'
              }
            >
              {showConfirmPassword
                ? <EyeOff size={18} />
                : <Eye size={18} />
              }
            </button>
          </div>

          {/* PASSWORD REQUIREMENTS */}
          <div className="register-password-info">
            <CheckCircle2 size={15} />
            Minimum 8 characters, including uppercase, lowercase and a number.
          </div>

          {/* ERROR */}
          {error && (
            <div className="register-feedback register-error" role="alert">
              {error}
            </div>
          )}

          {/* SUCCESS / INFO */}
          {message && (
            <div className="register-feedback register-message" role="status">
              {message}
            </div>
          )}

          {/* SUBMIT */}
          <button type="submit" className="register-button">
            Create Account
            <ArrowRight size={19} />
          </button>

        </form>

        {/* LOGIN LINK */}
        <p className="register-footer">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <div className="register-secure">
          <Lock size={14} />
          Your information is protected.
        </div>

      </div>
    </div>
  )
}

export default Register