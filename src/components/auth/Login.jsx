import React, { useState } from 'react';
import './login.css';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../../utils/api.js';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash, FaUser, FaEnvelope, FaLock, FaHeart, FaTint, FaUserPlus, FaSignInAlt } from 'react-icons/fa';

const Login = () => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
  const navigate = useNavigate();

  // Login state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    showPassword: false,
    rememberMe: false
  });

  // Register state
  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    showPassword: false,
    showConfirmPassword: false
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Validation helpers
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;
    
    const newErrors = {};
    if (!validateEmail(loginData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!validatePassword(loginData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setLoading(true);
    setErrors({});
    
    try {
      const trimmedEmail = loginData.email.toLowerCase().trim();
      const data = await login(trimmedEmail, loginData.password);
      
      if (data && data.token) {
        localStorage.setItem('auth', data.token);
        const userData = {
          email: trimmedEmail,
          fullName: data.user?.fullName || 'User'
        };
        localStorage.setItem('userInfo', JSON.stringify(userData));
        // Notify app that auth state changed so Navbar refreshes immediately
        window.dispatchEvent(new Event('auth-changed'));
        
        toast.success('🎉 Welcome back! Login successful!');
        setTimeout(() => navigate('/'), 100);
      } else {
        toast.error('Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.status === 401) {
        setErrors({ general: 'Invalid email or password. Please try again.' });
      } else if (error.status === 400) {
        setErrors({ general: 'Please check your email and password.' });
      } else {
        setErrors({ general: 'Unable to connect. Please check your internet connection.' });
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle Register
  const handleRegister = async (e) => {
    e.preventDefault();
    if (loading) return;
    
    const newErrors = {};
    if (!registerData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!validateEmail(registerData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!validatePassword(registerData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setLoading(true);
    setErrors({});
    
    try {
      const trimmedEmail = registerData.email.toLowerCase().trim();
      const data = await register({
        fullName: registerData.fullName.trim(),
        email: trimmedEmail,
        password: registerData.password
      });
      
      if (data && data.token) {
        localStorage.setItem('auth', data.token);
        const userData = {
          email: trimmedEmail,
          fullName: registerData.fullName.trim()
        };
        localStorage.setItem('userInfo', JSON.stringify(userData));
        // Notify app that auth state changed so Navbar refreshes immediately
        window.dispatchEvent(new Event('auth-changed'));
        
        toast.success('🎉 Registration successful! Welcome to Crimson Life!');
        setTimeout(() => navigate('/'), 100);
      } else {
        toast.error('Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Register error:', error);
      if (error.status === 409) {
        setErrors({ email: 'This email is already registered. Please login instead.' });
      } else if (error.status === 400) {
        setErrors({ general: 'Please check your information and try again.' });
      } else {
        setErrors({ general: 'Unable to connect. Please check your internet connection.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="floating-hearts">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`floating-heart heart-${i + 1}`}>
              {i % 2 === 0 ? '❤️' : '🩸'}
            </div>
          ))}
        </div>
      </div>
      
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-section">
            <FaTint className="brand-icon" />
            <h1 className="brand-title">Crimson Life</h1>
            <p className="brand-subtitle">Save Lives, Be a Hero</p>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            className={`tab-button ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('login');
              setErrors({});
            }}
          >
            <FaSignInAlt className="tab-icon" />
            Sign In
          </button>
          <button
            className={`tab-button ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('register');
              setErrors({});
            }}
          >
            <FaUserPlus className="tab-icon" />
            Sign Up
          </button>
        </div>

        {errors.general && (
          <div className="error-banner">
            {errors.general}
          </div>
        )}

        {activeTab === 'login' && (
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="form-group">
              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  className={errors.email ? 'error' : ''}
                  required
                />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <FaLock className="input-icon" />
                <input
                  type={loginData.showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  className={errors.password ? 'error' : ''}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setLoginData({...loginData, showPassword: !loginData.showPassword})}
                >
                  {loginData.showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={loginData.rememberMe}
                  onChange={(e) => setLoginData({...loginData, rememberMe: e.target.checked})}
                />
                <span className="checkmark"></span>
                Remember me
              </label>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <FaSignInAlt className="btn-icon" />
                  Sign In
                </>
              )}
            </button>
          </form>
        )}

        {activeTab === 'register' && (
          <form className="auth-form" onSubmit={handleRegister}>
            <div className="form-group">
              <div className="input-wrapper">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={registerData.fullName}
                  onChange={(e) => setRegisterData({...registerData, fullName: e.target.value})}
                  className={errors.fullName ? 'error' : ''}
                  required
                />
              </div>
              {errors.fullName && <span className="error-text">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                  className={errors.email ? 'error' : ''}
                  required
                />
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <FaLock className="input-icon" />
                <input
                  type={registerData.showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                  className={errors.password ? 'error' : ''}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setRegisterData({...registerData, showPassword: !registerData.showPassword})}
                >
                  {registerData.showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <FaLock className="input-icon" />
                <input
                  type={registerData.showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                  className={errors.confirmPassword ? 'error' : ''}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setRegisterData({...registerData, showConfirmPassword: !registerData.showConfirmPassword})}
                >
                  {registerData.showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <FaUserPlus className="btn-icon" />
                  Create Account
                </>
              )}
            </button>
          </form>
        )}

        <div className="auth-footer">
          <div className="hero-stats">
            <div className="stat-item">
              <FaHeart className="stat-icon" />
              <span>10K+ Lives Saved</span>
            </div>
            <span className="stat-divider">•</span>
            <div className="stat-item">
              <FaTint className="stat-icon" />
              <span>Safe & Secure</span>
            </div>
          </div>
          <p className="auth-tagline">
            Join our community of life-savers and make a difference today
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

