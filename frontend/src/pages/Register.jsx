import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ParkingCircle, User, Mail, Phone, Lock, ArrowRight } from 'lucide-react'
import './Register.css'

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    alert('Registration page is ready. Backend connection will be added later.')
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
            <input name="name" placeholder="Enter your full name"
              value={form.name} onChange={handleChange} required />
          </div>

          <label>Email Address</label>
          <div className="register-input">
            <Mail size={19} />
            <input type="email" name="email" placeholder="Enter your email"
              value={form.email} onChange={handleChange} required />
          </div>

          <label>Phone Number</label>
          <div className="register-input">
            <Phone size={19} />
            <input type="tel" name="phone" placeholder="Enter phone number"
              value={form.phone} onChange={handleChange} required />
          </div>

          <label>Password</label>
          <div className="register-input">
            <Lock size={19} />
            <input type="password" name="password" placeholder="Create password"
              value={form.password} onChange={handleChange} required />
          </div>

          <label>Confirm Password</label>
          <div className="register-input">
            <Lock size={19} />
            <input type="password" name="confirmPassword"
              placeholder="Confirm password"
              value={form.confirmPassword} onChange={handleChange} required />
          </div>

          <button type="submit" className="register-button">
            Create Account <ArrowRight size={19} />
          </button>
        </form>

        <p className="register-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register