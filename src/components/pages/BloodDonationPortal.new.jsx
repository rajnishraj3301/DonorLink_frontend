import React, { useState } from 'react';
import { FaHeart, FaTint, FaUser, FaPhone, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle, FaInfoCircle, FaHandHolding, FaShieldAlt, FaClock, FaAward, FaUsers, FaLifeRing } from 'react-icons/fa';
import './BloodDonationPortal.css';
import { registerDonation } from '../../utils/api.js';

const BloodDonationPortal = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bloodGroup: '',
    contact: '',
    email: '',
    address: '',
    donationDate: '',
    preferredTime: '',
    previousDonation: '',
    medicalConditions: '',
    emergencyContact: '',
    terms: false
  });
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];

  const donationBenefits = [
    { icon: <FaHeart />, title: 'Save Lives', description: 'One donation can save up to 3 lives' },
    { icon: <FaShieldAlt />, title: 'Health Check', description: 'Free mini health screening' },
    { icon: <FaAward />, title: 'Recognition', description: 'Certificate and donor card' },
    { icon: <FaLifeRing />, title: 'Emergency Priority', description: 'Priority access during emergencies' }
  ];

  const donationSteps = [
    { number: 1, title: 'Registration', description: 'Fill out donor information', icon: <FaUser /> },
    { number: 2, title: 'Health Screening', description: 'Quick health assessment', icon: <FaShieldAlt /> },
    { number: 3, title: 'Donation', description: 'Safe blood collection', icon: <FaTint /> },
    { number: 4, title: 'Recovery', description: 'Rest and refreshments', icon: <FaHandHolding /> }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.age) newErrors.age = 'Age is required';
      else if (formData.age < 18 || formData.age > 65) newErrors.age = 'Age must be between 18-65';
      if (!formData.bloodGroup) newErrors.bloodGroup = 'Blood group is required';
      if (!formData.contact.trim()) newErrors.contact = 'Contact number is required';
      else if (!/^\d{10}$/.test(formData.contact)) newErrors.contact = 'Enter valid 10-digit number';
    }
    
    if (step === 2) {
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter valid email';
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.donationDate) newErrors.donationDate = 'Donation date is required';
      if (!formData.preferredTime) newErrors.preferredTime = 'Preferred time is required';
    }
    
    if (step === 3) {
      if (!formData.emergencyContact.trim()) newErrors.emergencyContact = 'Emergency contact is required';
      if (!formData.terms) newErrors.terms = 'You must agree to terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    
    setIsLoading(true);
    try {
      const response = await registerDonation(formData);
      if (response.success) {
        setShowSuccess(true);
        setCurrentStep(1);
        setFormData({
          name: '', age: '', bloodGroup: '', contact: '', email: '',
          address: '', donationDate: '', preferredTime: '', previousDonation: '',
          medicalConditions: '', emergencyContact: '', terms: false
        });
      } else {
        alert(response.msg || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Failed to register. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const closeSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <div className="donation-portal">
      {/* Hero Section */}
      <section className="donation-hero">
        <div className="hero-background"></div>
        <div className="hero-content">
          <h1 className="hero-title">
            <FaHeart className="hero-icon" />
            Be a Life Saver
          </h1>
          <p className="hero-subtitle">
            Your donation can save up to 3 lives. Join our community of heroes and make a difference today.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Lives Saved</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5K+</span>
              <span className="stat-label">Active Donors</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Locations</span>
            </div>
          </div>
        </div>
      </section>

      <div className="portal-container">
        {/* Benefits Section */}
        <section className="benefits-section">
          <h2 className="section-title">Why Donate Blood?</h2>
          <div className="benefits-grid">
            {donationBenefits.map((benefit, index) => (
              <div key={index} className="benefit-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="benefit-icon">{benefit.icon}</div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Steps */}
        <section className="process-section">
          <h2 className="section-title">Donation Process</h2>
          <div className="steps-timeline">
            {donationSteps.map((step, index) => (
              <div key={index} className="step-item">
                <div className="step-number">{step.icon}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Registration Form */}
        <section className="registration-section">
          <div className="form-container">
            <div className="form-header">
              <h2 className="form-title">Register to Donate</h2>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(currentStep / 3) * 100}%` }}></div>
              </div>
              <div className="step-indicators">
                {[1, 2, 3].map(step => (
                  <div key={step} className={`step-indicator ${currentStep >= step ? 'active' : ''}`}>
                    {currentStep > step ? <FaCheckCircle /> : step}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="donation-form">
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <div className="form-step">
                  <h3 className="step-heading">
                    <FaUser className="step-icon" />
                    Personal Information
                  </h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <div className="input-wrapper">
                        <FaUser className="input-icon" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className={errors.name ? 'error' : ''}
                        />
                      </div>
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>
                    
                    <div className="form-group">
                      <label>Age *</label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        placeholder="Age (18-65)"
                        min="18"
                        max="65"
                        className={errors.age ? 'error' : ''}
                      />
                      {errors.age && <span className="error-text">{errors.age}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Blood Group *</label>
                      <div className="select-wrapper">
                        <select
                          name="bloodGroup"
                          value={formData.bloodGroup}
                          onChange={handleInputChange}
                          className={errors.bloodGroup ? 'error' : ''}
                        >
                          <option value="">Select Blood Group</option>
                          {bloodGroups.map(group => (
                            <option key={group} value={group}>{group}</option>
                          ))}
                        </select>
                      </div>
                      {errors.bloodGroup && <span className="error-text">{errors.bloodGroup}</span>}
                    </div>

                    <div className="form-group">
                      <label>Contact Number *</label>
                      <div className="input-wrapper">
                        <FaPhone className="input-icon" />
                        <input
                          type="tel"
                          name="contact"
                          value={formData.contact}
                          onChange={handleInputChange}
                          placeholder="10-digit mobile number"
                          className={errors.contact ? 'error' : ''}
                        />
                      </div>
                      {errors.contact && <span className="error-text">{errors.contact}</span>}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Donation Details */}
              {currentStep === 2 && (
                <div className="form-step">
                  <h3 className="step-heading">
                    <FaCalendarAlt className="step-icon" />
                    Donation Details
                  </h3>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        className={errors.email ? 'error' : ''}
                      />
                      {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Address *</label>
                    <div className="input-wrapper">
                      <FaMapMarkerAlt className="input-icon" />
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Enter your complete address"
                        rows="3"
                        className={errors.address ? 'error' : ''}
                      ></textarea>
                    </div>
                    {errors.address && <span className="error-text">{errors.address}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Preferred Donation Date *</label>
                      <input
                        type="date"
                        name="donationDate"
                        value={formData.donationDate}
                        onChange={handleInputChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={errors.donationDate ? 'error' : ''}
                      />
                      {errors.donationDate && <span className="error-text">{errors.donationDate}</span>}
                    </div>

                    <div className="form-group">
                      <label>Preferred Time *</label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className={errors.preferredTime ? 'error' : ''}
                      >
                        <option value="">Select Time</option>
                        {timeSlots.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                      {errors.preferredTime && <span className="error-text">{errors.preferredTime}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Previous Donation Experience</label>
                    <select
                      name="previousDonation"
                      value={formData.previousDonation}
                      onChange={handleInputChange}
                    >
                      <option value="">Select</option>
                      <option value="first-time">First Time Donor</option>
                      <option value="regular">Regular Donor</option>
                      <option value="occasional">Occasional Donor</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 3: Health & Confirmation */}
              {currentStep === 3 && (
                <div className="form-step">
                  <h3 className="step-heading">
                    <FaShieldAlt className="step-icon" />
                    Health Information & Confirmation
                  </h3>
                  
                  <div className="form-group">
                    <label>Emergency Contact Number *</label>
                    <div className="input-wrapper">
                      <FaPhone className="input-icon" />
                      <input
                        type="tel"
                        name="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={handleInputChange}
                        placeholder="Emergency contact number"
                        className={errors.emergencyContact ? 'error' : ''}
                      />
                    </div>
                    {errors.emergencyContact && <span className="error-text">{errors.emergencyContact}</span>}
                  </div>

                  <div className="form-group">
                    <label>Medical Conditions (if any)</label>
                    <textarea
                      name="medicalConditions"
                      value={formData.medicalConditions}
                      onChange={handleInputChange}
                      placeholder="Please list any current medications or health conditions"
                      rows="3"
                    ></textarea>
                  </div>

                  <div className="form-group checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="terms"
                        checked={formData.terms}
                        onChange={handleInputChange}
                        className={errors.terms ? 'error' : ''}
                      />
                      <span className="checkmark"></span>
                      I agree to the <a href="#" className="terms-link">Terms and Conditions</a> and confirm that all information provided is accurate.
                    </label>
                    {errors.terms && <span className="error-text">{errors.terms}</span>}
                  </div>

                  <div className="info-box">
                    <FaInfoCircle className="info-icon" />
                    <div>
                      <h4>Before Donation:</h4>
                      <ul>
                        <li>Eat a healthy meal and stay hydrated</li>
                        <li>Get adequate sleep the night before</li>
                        <li>Bring a valid ID and this registration</li>
                        <li>Avoid alcohol and smoking 24 hours prior</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Navigation */}
              <div className="form-navigation">
                {currentStep > 1 && (
                  <button type="button" onClick={handlePrev} className="nav-btn prev-btn">
                    Previous
                  </button>
                )}
                
                {currentStep < 3 ? (
                  <button type="button" onClick={handleNext} className="nav-btn next-btn">
                    Next Step
                  </button>
                ) : (
                  <button type="submit" disabled={isLoading} className="nav-btn submit-btn">
                    {isLoading ? (
                      <><div className="loading-spinner"></div> Processing...</>
                    ) : (
                      <>Register for Donation <FaHeart /></>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="success-modal">
            <div className="success-header">
              <FaCheckCircle className="success-icon" />
              <h2>Registration Successful!</h2>
            </div>
            <div className="success-content">
              <p>Thank you <strong>{formData.name}</strong> for registering to donate blood!</p>
              <div className="success-details">
                <div className="detail-item">
                  <FaCalendarAlt className="detail-icon" />
                  <span>Donation Date: <strong>{formData.donationDate}</strong></span>
                </div>
                <div className="detail-item">
                  <FaClock className="detail-icon" />
                  <span>Time: <strong>{formData.preferredTime}</strong></span>
                </div>
                <div className="detail-item">
                  <FaTint className="detail-icon" />
                  <span>Blood Group: <strong>{formData.bloodGroup}</strong></span>
                </div>
              </div>
              <p className="success-note">
                We'll send you a confirmation message and further instructions to your contact number.
              </p>
            </div>
            <button onClick={closeSuccess} className="success-close-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BloodDonationPortal;