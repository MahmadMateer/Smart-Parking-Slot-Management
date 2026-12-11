import { useState } from 'react'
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

import './Login.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [userType, setUserType] = useState('user')

  return (
    <div className="login-page">

      {/* LEFT SIDE */}
      <div className="login-left">

        <a href="/" className="login-brand">
          <div className="login-brand-icon">
            <ParkingCircle size={27} />
          </div>
          Park<span>Ease</span>
        </a>

        <div className="login-welcome">
          <span className="login-tag">SMART PARKING SOLUTION</span>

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
              className={userType === 'user' ? 'account-active' : ''}
              onClick={() => setUserType('user')}
            >
              <UserRound size={18} />
              User Login
            </button>

            <button
              className={userType === 'admin' ? 'account-active' : ''}
              onClick={() => setUserType('admin')}
            >
              <ShieldCheck size={18} />
              Admin Login
            </button>

          </div>

          <form onSubmit={(e) => e.preventDefault()}>

            <label>Email Address</label>

            <div className="input-wrapper">
              <Mail size={19} />

              <input
                type="email"
                placeholder="Enter your email address"
                required
              />
            </div>

            <label>Password</label>

            <div className="input-wrapper">
              <Lock size={19} />

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="form-options">
              <label className="remember-option">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#">Forgot password?</a>
            </div>

            <button type="submit" className="login-submit">
              Sign In <ArrowRight size={18} />
            </button>

          </form>

          <div className="register-link">
            Don't have an account?
            <a href="/register"> Create Account</a>
          </div>

          <div className="secure-note">
            <ShieldCheck size={15} />
            Your information is protected and secure.
          </div>

        </div>

      </div>

    </div>
  )
}

export default Login