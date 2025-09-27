import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FaSignInAlt,
  FaSignOutAlt,
  FaTint,
  FaHome,
  FaHeartbeat,
  FaSearch,
  FaInfoCircle,
  FaUser,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { getUser } from '../../utils/api.js';
import { toast } from 'react-toastify';
import ProtectedLink from '../auth/ProtectedLink.jsx';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  // Keep navbar sticky; remove hide-on-scroll for stability

  // Centralized user loader to reuse across events/navigation
  const loadUserData = async () => {
    try {
      const userStr = localStorage.getItem('userInfo');
      if (userStr) {
        try {
          const cachedUser = JSON.parse(userStr);
          setUser(cachedUser);
        } catch (err) {
          console.error('Error parsing cached user data:', err);
        }
      }

      const token = localStorage.getItem('auth');
      if (!token) {
        return; // unauthenticated; don't hit API
      }

      const freshUserData = await getUser();
      if (freshUserData) {
        setUser(freshUserData);
        localStorage.setItem('userInfo', JSON.stringify(freshUserData));
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      if (error.status === 401) {
        localStorage.removeItem('auth');
        localStorage.removeItem('userInfo');
        setUser(null);
      }
    }
  };

  useEffect(() => {

    const token = localStorage.getItem('auth');
    if (token) {
      loadUserData();
    } else {
      setUser(null);
      localStorage.removeItem('userInfo');
    }

    const handleStorageChange = (e) => {
      if (e.key === 'auth') {
        if (!e.newValue) {
          setUser(null);
          localStorage.removeItem('userInfo');
        } else {
          loadUserData();
        }
      }
    };

    const handleAuthChanged = () => loadUserData();
    const handleFocus = () => loadUserData();

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('auth-changed', handleAuthChanged);
    window.addEventListener('focus', handleFocus);
    const refreshInterval = setInterval(loadUserData, 5 * 60 * 1000); // Refresh every 5 minutes

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('auth-changed', handleAuthChanged);
      window.removeEventListener('focus', handleFocus);
      clearInterval(refreshInterval);
    };
  }, []);

  // Also refresh when the route changes (e.g., navigate('/') right after login)
  useEffect(() => {
    const token = localStorage.getItem('auth');
    if (token) {
      loadUserData();
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('userInfo');
    setShowUserMenu(false);
    setUser(null);
    // Notify other parts of the app (including this component) about auth change
    window.dispatchEvent(new Event('auth-changed'));
    toast.success('Logged out successfully');
    navigate('/');
  };

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
    setShowUserMenu(false); // Close user menu when toggling navbar
  };

  return (
  <nav className={`navbar`}>
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/" className="logo" onClick={toggleNavbar}>
            <FaTint className="logo-icon" /> DonorLink
          </Link>
        </div>

        <div className="nav-toggle" onClick={toggleNavbar}>
          {isOpen ? <FaTimes className="icon" /> : <FaBars className="icon" />}
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <div className="nav-links">
            <div className="nav-links-center">
              <Link to="/" className="quick-link" onClick={toggleNavbar}>
                <FaHome className="icon" /> Home
              </Link>

              <ProtectedLink to="/blood-availability" className="quick-link" onClick={toggleNavbar}>
                <FaHeartbeat className="icon" /> Blood Availability
              </ProtectedLink>

              <ProtectedLink to="/healthcare-camp" className="quick-link" onClick={toggleNavbar}>
                <FaSearch className="icon" /> Healthcare Camps
              </ProtectedLink>

              <ProtectedLink to="/blood-donation" className="quick-link" onClick={toggleNavbar}>
                 <FaTint className="icon" /> Donate Blood
              </ProtectedLink>

              <ProtectedLink to="/about" className="quick-link" onClick={toggleNavbar}>
                <FaInfoCircle className="icon" /> About Us
              </ProtectedLink>
            </div>

            <div className="nav-links-right">
              {user ? (
                <div className="user-section">
                  <div className="user-info" onClick={() => setShowUserMenu(!showUserMenu)}>
                    <FaUser className="icon" />
                    <span>{user.fullName}</span>
                  </div>
                  {showUserMenu && (
                    <div className="user-menu">
                      <div className="user-menu-info">
                        <strong>{user.fullName}</strong>
                        <small>{user.email}</small>
                      </div>
                      <div className="quick-link" onClick={handleLogout}>
                        <FaSignOutAlt className="icon" /> Logout
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="quick-link" onClick={toggleNavbar}>
                  <FaSignInAlt className="icon" /> Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;