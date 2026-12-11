
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ParkingCircle,
  User,
  Mail,
  Lock,
  ArrowRight,
} from 'lucide-react'

import { registerUser } from '../services/authService'
import './Register.css'

function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })

    setError('')
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (form.password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      })

      if (!response.success || !response.user) {
        throw new Error(response.message || 'Registration failed.')
      }

      // Save the registered user's details.
      localStorage.setItem('user', JSON.stringify(response.user))

      setMessage('Account created successfully! Redirecting...')

      navigate('/user-dashboard')
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">

      <Link to="/" className="register-brand">
        <ParkingCircle size={30} />
        <span>Park<span>Ease</span></span>
      </Link>

      <div className="register-card">

        <div className="register-heading">
          <h1>Create Account</h1>
          <p>Join ParkEase and make parking effortless.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>

          <div className="register-input">
            <User size={19} />
            <input
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>

          <div className="register-input">
            <Mail size={19} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>

          <div className="register-input">
            <Lock size={19} />
            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          <label>Confirm Password</label>

          <div className="register-input">
            <Lock size={19} />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          {error && (
            <div className="login-feedback login-error" role="alert">
              {error}
            </div>
          )}

          {message && (
            <div className="login-feedback login-message" role="status">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="register-button"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <ArrowRight size={19} />}
          </button>

        </form>

        <p className="register-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register;