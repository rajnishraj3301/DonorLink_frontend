import React, { useState } from 'react';
import './LoginDesign.css';
import { FaUser, FaLock } from 'react-icons/fa';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [forgotEmail, setForgotEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Login:', { username, password, rememberMe });
  };

  const handleSendOTP = (e) => {
    e.preventDefault();
    console.log('OTP sent to:', forgotEmail);
    setOtpSent(true);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    console.log('Registering:', registerData);
    // You can call API here
  };

  return (
    <div className="login-background">
      <div className="login-card">
        <h2>
          {showForgotPassword
            ? 'Forgot Password'
            : showRegister
            ? 'Register'
            : 'Login'}
        </h2>

        {/* ==== LOGIN FORM ==== */}
        {!showForgotPassword && !showRegister && (
          <form onSubmit={handleLogin}>
            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="input-wrapper">
              <FaLock className="input-icon" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="login-options">
              <label>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                /> Remember me
              </label>
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  setShowForgotPassword(true);
                  setOtpSent(false);
                  setForgotEmail('');
                }}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="login-btn">Login</button>

            <p className="register-text">
              Don't have an account?{' '}
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  setShowRegister(true);
                }}
              >
                Register
              </button>
            </p>
          </form>
        )}

        {/* ==== FORGOT PASSWORD FORM ==== */}
        {showForgotPassword && (
          <form onSubmit={handleSendOTP}>
            <input
              type="email"
              placeholder="Enter registered email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              required
              className="otp-email-input"
            />

            <button type="submit" className="login-btn">Send OTP</button>

            {otpSent && (
              <p style={{ color: '#00ffcc', marginTop: '10px' }}>
                OTP has been sent to <strong>{forgotEmail}</strong>
              </p>
            )}

            <p className="register-text">
              <button
                type="button"
                className="link-button"
                onClick={() => setShowForgotPassword(false)}
              >
                ← Back to Login
              </button>
            </p>
          </form>
        )}

        {/* ==== REGISTER FORM ==== */}
        {showRegister && (
          <form onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Your Name"
              value={registerData.name}
              onChange={(e) =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
              required
              className="otp-email-input"
            />

            <input
              type="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              required
              className="otp-email-input"
            />

            <input
              type="password"
              placeholder="Password"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              required
              className="otp-email-input"
            />

            <button type="submit" className="login-btn">Register</button>

            <p className="register-text">
              <button
                type="button"
                className="link-button"
                onClick={() => setShowRegister(false)}
              >
                ← Back to Login
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
