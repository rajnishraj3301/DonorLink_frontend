import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaHome,
  FaTint,
  FaHeart,
  FaUserPlus,
  FaInfoCircle,
  FaPhone,
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/"><FaHome className="icon" /> Home</Link></li>
            <li><Link to="/blood-donation"><FaTint className="icon" /> Blood Donation</Link></li>
            <li><Link to="/healthcare-camp"><FaHeart className="icon" /> Healthcare Camp</Link></li>
            <li><Link to="/login"><FaUserPlus className="icon" /> Login</Link></li>
            <li><Link to="/about"><FaInfoCircle className="icon" /> About</Link></li>
          </ul>
        </div>
        
        <div className="Contact">
          <h3>Contact Us</h3>
          <ul>
            <li><FaPhone className="icon" /> +91-9955619557</li>
            <li><FaEnvelope className="icon" /> rajputrajnishraj7@gmail.com</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Connect With Us</h3>
          <div className="social-links">
            <a href="#" className="social-link"><FaFacebook /></a>
            <a href="#" className="social-link"><FaTwitter /></a>
            <a href="#" className="social-link"><FaInstagram /></a>
            <a href="#" className="social-link"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} DonorLink. All rights reserved. @Rajnish @Praveer</p>
      </div>
    </footer>
  );
};

export default Footer;
