import React, { useState, useEffect } from 'react';
import { 
  FaHospital, 
  FaMapMarkerAlt, 
  FaCalendar, 
  FaClock, 
  FaUser, 
  FaStethoscope,
  FaSearch,
  FaFilter,
  FaChevronRight,
  FaTimes,
  FaPhone,
  FaCheck,
  FaExclamationTriangle,
  FaHeart,
  FaUsers,
  FaMedkit
} from 'react-icons/fa';
import './HealthCareCamp.css';
import { registerHealthcare } from '../../utils/api.js';
import igims from '../../assets/igims.jpg';
import cns from '../../assets/cns.jpg';
import paras from '../../assets/paras.jpg';
import sri from '../../assets/sri.jpg';
import ss from '../../assets/ss.jpg';

const HealthCareCamp = () => {
  const [activeView, setActiveView] = useState('camps'); // camps or register
  const [selectedCamp, setSelectedCamp] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({ camps: 0, people: 0, doctors: 0 });
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    contact: '',
    location: '',
    symptoms: '',
    campId: ''
  });

  // Animate stats on component mount
  useEffect(() => {
    const animateStats = () => {
      const targets = { camps: 150, people: 50000, doctors: 25 };
      const duration = 2000; // 2 seconds
      const frameRate = 60;
      const totalFrames = (duration / 1000) * frameRate;
      
      let frame = 0;
      const timer = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        setAnimatedStats({
          camps: Math.round(targets.camps * easeOutQuart),
          people: Math.round(targets.people * easeOutQuart),
          doctors: Math.round(targets.doctors * easeOutQuart)
        });
        
        if (frame >= totalFrames) {
          clearInterval(timer);
          setAnimatedStats(targets);
        }
      }, 1000 / frameRate);
    };

    const timeout = setTimeout(animateStats, 500);
    return () => clearTimeout(timeout);
  }, []);

  // Mock healthcare camps data
  const [healthcampData] = useState([
    {
      id: 1,
      title: "Free General Health Checkup Camp",
      location: "IGIMS, Patna",
      address: "Indira Gandhi Institute of Medical Sciences, Bailey Road, Patna",
      date: "2024-12-15",
      time: "9:00 AM - 4:00 PM",
      services: ["Blood Pressure Check", "Blood Sugar Test", "BMI Assessment", "General Consultation"],
      doctor: "Dr. Rajesh Kumar",
      specialization: "General Medicine",
      capacity: 200,
      registered: 85,
      contact: "+91 9876543210",
      description: "Comprehensive health checkup camp focusing on preventive care and early detection of common health issues.",
      isUrgent: false,
      image: igims
    },
    {
      id: 2,
      title: "Cardiac Health Screening Camp",
      location: "Shrinivas Hospital, Patna",
      address: "Shrinivas Hospital, Boring Canal Road, Patna",
      date: "2024-12-18",
      time: "8:00 AM - 2:00 PM",
      services: ["ECG", "Echo Cardiography", "Cardiac Consultation", "Blood Pressure Monitoring"],
      doctor: "Dr. Priya Sharma",
      specialization: "Cardiology",
      capacity: 150,
      registered: 120,
      contact: "+91 9876543211",
      description: "Specialized cardiac screening for early detection of heart diseases and cardiovascular risk factors.",
      isUrgent: true,
      image: sri
    },
    {
      id: 3,
      title: "Women's Health & Wellness Camp",
      location: "S.S Hospital, Patna",
      address: "S.S Hospital, Frazer Road, Patna",
      date: "2024-12-20",
      time: "10:00 AM - 5:00 PM",
      services: ["Gynecological Consultation", "Breast Screening", "Bone Density Test", "Nutrition Counseling"],
      doctor: "Dr. Sunita Singh",
      specialization: "Gynecology",
      capacity: 100,
      registered: 45,
      contact: "+91 9876543212",
      description: "Comprehensive women's health camp covering gynecological care, preventive screenings, and wellness guidance.",
      isUrgent: false,
      image: ss
    },
    {
      id: 4,
      title: "Diabetes & Endocrine Care Camp",
      location: "PARAS HRMI Hospital, Patna",
      address: "PARAS HRMI Hospital, Raja Bazar, Patna",
      date: "2024-12-22",
      time: "9:00 AM - 3:00 PM",
      services: ["HbA1c Test", "Thyroid Function Test", "Diabetic Foot Screening", "Diet Consultation"],
      doctor: "Dr. Amit Verma",
      specialization: "Endocrinology",
      capacity: 120,
      registered: 95,
      contact: "+91 9876543213",
      description: "Specialized camp for diabetes management, thyroid disorders, and comprehensive endocrine care.",
      isUrgent: true,
      image: paras
    },
    {
      id: 5,
      title: "Pediatric Health & Vaccination Camp",
      location: "CNS Hospital, Patna",
      address: "CNS Hospital, Kankarbagh, Patna",
      date: "2024-12-25",
      time: "8:00 AM - 4:00 PM",
      services: ["Child Health Checkup", "Vaccination", "Growth Assessment", "Pediatric Consultation"],
      doctor: "Dr. Ravi Kumar",
      specialization: "Pediatrics",
      capacity: 180,
      registered: 65,
      contact: "+91 9876543214",
      description: "Complete pediatric care including vaccinations, growth monitoring, and child health assessments.",
      isUrgent: false,
      image: cns
    }
  ]);

  // Clear all filters
  const clearAllFilters = () => {
    setSearchTerm('');
    setFilterLocation('');
    setFilterDate('');
  };

  // Filter camps based on search and filters
  const filteredCamps = healthcampData.filter(camp => {
    const matchesSearch = camp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         camp.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         camp.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filterLocation === '' || camp.location.includes(filterLocation);
    const matchesDate = filterDate === '' || camp.date === filterDate;
    
    return matchesSearch && matchesLocation && matchesDate;
  });

  // Handle registration form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle registration submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const registrationData = {
        ...formData,
        campId: selectedCamp?.id,
        campTitle: selectedCamp?.title
      };
      
      const data = await registerHealthcare(registrationData);
      if (data.msg === "Registered successfully") {
        setShowSuccessModal(true);
        setShowRegistrationModal(false);
        // Reset form
        setFormData({
          name: '',
          age: '',
          contact: '',
          location: '',
          symptoms: '',
          campId: ''
        });
      } else {
        alert(data.msg || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to server. Please make sure the backend server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  // Open registration modal for selected camp
  const openRegistration = (camp) => {
    setSelectedCamp(camp);
    setFormData(prev => ({ ...prev, location: camp.location, campId: camp.id }));
    setShowRegistrationModal(true);
  };

  // Close modals
  const closeRegistrationModal = () => {
    setShowRegistrationModal(false);
    setSelectedCamp(null);
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
  };

  return (
    <div className="healthcare-container">
      {/* Hero Section */}
      <section className="healthcare-hero">
        <div className="hero-background"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <FaHospital className="title-icon" />
              Healthcare Camps
            </h1>
            <p className="hero-subtitle">
              Join our free healthcare camps for comprehensive health checkups, 
              expert consultations, and preventive care services in your community.
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat-card" onClick={() => setSearchTerm('')}>
              <span className="stat-number">{animatedStats.camps}+</span>
              <span className="stat-label">Camps Organized</span>
            </div>
            <div className="stat-card" onClick={() => setFilterLocation('')}>
              <span className="stat-number">{animatedStats.people.toLocaleString()}+</span>
              <span className="stat-label">People Served</span>
            </div>
            <div className="stat-card" onClick={() => setFilterDate('')}>
              <span className="stat-number">{animatedStats.doctors}+</span>
              <span className="stat-label">Expert Doctors</span>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="search-filters-section">
        <div className="search-filters-container">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search camps by name, location, or doctor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {(searchTerm || filterLocation || filterDate) && (
              <button 
                onClick={clearAllFilters} 
                className="clear-filters-btn"
                title="Clear all filters"
              >
                <FaTimes />
              </button>
            )}
          </div>
          
          <div className="filters">
            <div className="filter-group">
              <FaMapMarkerAlt className="filter-icon" />
              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="filter-select"
              >
                <option value="">All Locations</option>
                <option value="IGIMS">IGIMS, Patna</option>
                <option value="Shrinivas">Shrinivas Hospital</option>
                <option value="S.S Hospital">S.S Hospital</option>
                <option value="PARAS">PARAS HRMI Hospital</option>
                <option value="CNS">CNS Hospital</option>
              </select>
            </div>
            
            <div className="filter-group">
              <FaCalendar className="filter-icon" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="filter-input"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Camps Grid */}
      <section className="camps-section">
        <div className="camps-container">
          <div className="section-header">
            <h2 className="section-title">Upcoming Healthcare Camps</h2>
            <p className="section-subtitle">
              Find and register for free healthcare camps in your area
            </p>
            <div className="results-counter">
              <span className="results-text">
                Showing <strong>{filteredCamps.length}</strong> of <strong>{healthcampData.length}</strong> camps
                {(searchTerm || filterLocation || filterDate) && (
                  <button onClick={clearAllFilters} className="clear-link">
                    • Clear filters
                  </button>
                )}
              </span>
            </div>
          </div>

          {filteredCamps.length === 0 ? (
            <div className="empty-state">
              <FaStethoscope className="empty-icon" />
              <h3 className="empty-title">No camps found</h3>
              <p className="empty-message">
                Try adjusting your search criteria or check back later for new camps.
              </p>
            </div>
          ) : (
            <div className="camps-grid">
              {filteredCamps.map((camp) => (
                <div key={camp.id} className="camp-card">
                  {camp.isUrgent && (
                    <div className="urgent-badge">
                      <FaExclamationTriangle /> Limited Slots
                    </div>
                  )}
                  
                  <div className="camp-image">
                    <img src={camp.image} alt={camp.title} />
                    <div className="camp-overlay">
                      <div className="specialization-badge">
                        <FaStethoscope />
                        {camp.specialization}
                      </div>
                    </div>
                  </div>
                  
                  <div className="camp-content">
                    <h3 className="camp-title">{camp.title}</h3>
                    <p className="camp-description">{camp.description}</p>
                    
                    <div className="camp-details">
                      <div className="detail-item">
                        <FaMapMarkerAlt className="detail-icon" />
                        <div>
                          <strong>{camp.location}</strong>
                          <small>{camp.address}</small>
                        </div>
                      </div>
                      
                      <div className="detail-item">
                        <FaCalendar className="detail-icon" />
                        <div>
                          <strong>{new Date(camp.date).toLocaleDateString()}</strong>
                          <small>{camp.time}</small>
                        </div>
                      </div>
                      
                      <div className="detail-item">
                        <FaUser className="detail-icon" />
                        <div>
                          <strong>{camp.doctor}</strong>
                          <small>{camp.specialization}</small>
                        </div>
                      </div>
                    </div>
                    
                    <div className="services-list">
                      <h4>Services Included:</h4>
                      <div className="services-tags">
                        {camp.services.map((service, index) => (
                          <span key={index} className="service-tag">
                            <FaMedkit />
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="camp-stats">
                      <div className="capacity-bar">
                        <div className="capacity-info">
                          <span>Registered: {camp.registered}/{camp.capacity}</span>
                          <span className="availability">
                            {camp.capacity - camp.registered} slots left
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill"
                            style={{ width: `${(camp.registered / camp.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="camp-actions">
                      <button
                        onClick={() => openRegistration(camp)}
                        className="register-btn"
                        disabled={camp.registered >= camp.capacity}
                      >
                        {camp.registered >= camp.capacity ? (
                          <>
                            <FaTimes /> Full
                          </>
                        ) : (
                          <>
                            <FaHeart /> Register Now
                          </>
                        )}
                      </button>
                      
                      <a
                        href={`tel:${camp.contact}`}
                        className="contact-btn"
                      >
                        <FaPhone /> Contact
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Registration Modal */}
      {showRegistrationModal && selectedCamp && (
        <div className="modal-overlay">
          <div className="modal-content registration-modal">
            <div className="modal-header">
              <h2>
                <FaHeart className="modal-icon" />
                Register for Health Camp
              </h2>
              <button onClick={closeRegistrationModal} className="close-btn">
                <FaTimes />
              </button>
            </div>
            
            <div className="selected-camp-info">
              <h3>{selectedCamp.title}</h3>
              <div className="camp-quick-info">
                <span><FaMapMarkerAlt /> {selectedCamp.location}</span>
                <span><FaCalendar /> {new Date(selectedCamp.date).toLocaleDateString()}</span>
                <span><FaClock /> {selectedCamp.time}</span>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="registration-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <div className="input-wrapper">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Age *</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Age"
                    min="1"
                    max="120"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Contact Number *</label>
                <div className="input-wrapper">
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="Enter your mobile number"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Symptoms / Health Concerns</label>
                <textarea
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleChange}
                  placeholder="Describe any symptoms or health concerns you have..."
                  rows="4"
                />
              </div>
              
              <div className="form-actions">
                <button
                  type="button"
                  onClick={closeRegistrationModal}
                  className="cancel-btn"
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="loading-spinner"></div>
                      Registering...
                    </>
                  ) : (
                    <>
                      <FaCheck /> Register
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-content success-modal">
            <div className="success-content">
              <div className="success-icon">
                <FaCheck />
              </div>
              <h2>Registration Successful!</h2>
              <p>
                Thank you, <strong>{formData.name}</strong>! You have been successfully 
                registered for the healthcare camp.
              </p>
              <div className="success-details">
                <div className="detail">
                  <strong>Camp:</strong> {selectedCamp?.title}
                </div>
                <div className="detail">
                  <strong>Venue:</strong> {selectedCamp?.location}
                </div>
                <div className="detail">
                  <strong>Date & Time:</strong> {new Date(selectedCamp?.date).toLocaleDateString()} at {selectedCamp?.time}
                </div>
                <div className="detail">
                  <strong>Contact:</strong> We'll reach you at {formData.contact}
                </div>
              </div>
              <div className="success-actions">
                <button onClick={closeSuccessModal} className="success-btn">
                  <FaCheck /> Got it!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthCareCamp;
