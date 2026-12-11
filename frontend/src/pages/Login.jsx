import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ParkingCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  UserRound,
} from 'lucide-react'

import { loginUser } from '../services/authService'
import { adminLogin } from '../services/adminService'
import './Login.css'

function Login() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [userType, setUserType] = useState('user')

  const [form, setForm] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))

    setError('')
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.')
      return
    }

    setLoading(true)

    try {
      const credentials = {
        email: form.email.trim(),
        password: form.password,
      }

      // ADMIN LOGIN
      if (userType === 'admin') {
        // Clear previous user session
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        localStorage.removeItem('admin')

        const response = await adminLogin(credentials)

        if (!response.success || !response.token || !response.admin) {
          throw new Error(response.message || 'Admin login failed.')
        }

        setMessage('Admin login successful! Redirecting...')

        navigate('/admin-dashboard')
        return
      }

      // USER LOGIN
      // Clear previous admin session
      localStorage.removeItem('token')
      localStorage.removeItem('admin')

      const response = await loginUser(credentials)

      if (!response.success || !response.user) {
        throw new Error(response.message || 'Login failed.')
      }

      localStorage.setItem('user', JSON.stringify(response.user))

      localStorage.setItem(
        'rememberMe',
        form.rememberMe ? 'true' : 'false'
      )

      setMessage('Login successful! Redirecting...')

      navigate('/user-dashboard')

    } catch (err) {
      setError(
        err.message || 'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">

      {/* LEFT SIDE */}
      <div className="login-left">

        <Link to="/" className="login-brand">
          <div className="login-brand-icon">
            <ParkingCircle size={27} />
          </div>
          Park<span>Ease</span>
        </Link>

        <div className="login-welcome">
          <span className="login-tag">
            SMART PARKING SOLUTION
          </span>

          <h1>
            Welcome to
            <br />
            <span>smarter parking.</span>
          </h1>

          <p>
            Find your space, reserve your slot and enjoy
            a seamless parking experience.
          </p>

          <div className="login-benefit">
            <ShieldCheck size={20} />
            <span>Simple. Secure. Convenient.</span>
          </div>
        </div>

        <div className="login-left-footer">
          © 2026 ParkEase. All rights reserved.
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">

        <div className="login-form-container">

          <div className="form-heading">
            <span>WELCOME BACK</span>
            <h2>Sign in to ParkEase</h2>
            <p>Enter your details to access your account.</p>
          </div>

          {/* ACCOUNT TYPE */}
          <div className="account-selector">

            <button
              type="button"
              className={userType === 'user' ? 'account-active' : ''}
              onClick={() => {
                setUserType('user')
                setError('')
                setMessage('')
              }}
            >
              <UserRound size={18} />
              User Login
            </button>

            <button
              type="button"
              className={userType === 'admin' ? 'account-active' : ''}
              onClick={() => {
                setUserType('admin')
                setError('')
                setMessage('')
              }}
            >
              <ShieldCheck size={18} />
              Admin Login
            </button>

          </div>

          <form onSubmit={handleSubmit}>

            <label htmlFor="login-email">Email Address</label>

            <div className="input-wrapper">
              <Mail size={19} />

              <input
                id="login-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>

            <div className="input-wrapper">
              <Lock size={19} />

              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword
                  ? <EyeOff size={18} />
                  : <Eye size={18} />
                }
              </button>
            </div>

            <div className="form-options">

              <label className="remember-option">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={form.rememberMe}
                  onChange={handleChange}
                />
                Remember me
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  setMessage('Password recovery is not available yet.')
                }
              >
                Forgot password?
              </button>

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
              className="login-submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : userType === 'admin'
                  ? 'Admin Sign In'
                  : 'Sign In'
              }

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          {userType === 'user' && (
            <div className="register-link">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </div>
          )}

          <div className="secure-note">
            <ShieldCheck size={15} />
            Your information is protected and secure.
          </div>

        </div>

      </div>

    </div>
  )
}

export default Login;