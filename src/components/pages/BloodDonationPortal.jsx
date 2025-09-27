import React, { useMemo, useState } from 'react';
import './BloodDonationPortal.css';
import { registerDonation } from '../../utils/api.js';
import { hospitals } from '../../data/hospitals.js';
import { FaHeart, FaTint, FaHospital, FaMapMarkerAlt, FaClock, FaUser, FaPhone } from 'react-icons/fa';

function BloodDonation() {
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    contact: '',
    donationDate: '',
    hospitalId: '',
  });

  const [successCard, setSuccessCard] = useState(null);
  const selectedHospital = useMemo(
    () => hospitals.find(h => String(h.id) === String(formData.hospitalId)) || null,
    [formData.hospitalId]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessCard(null);
    const payload = {
      name: formData.name,
      bloodGroup: formData.bloodGroup,
      contact: formData.contact,
      donationDate: formData.donationDate,
      // Additional meta for backend if accepted; backend currently stores defined fields
      hospital: selectedHospital?.name,
      location: selectedHospital?.address,
      time: selectedHospital?.time,
    };

    try {
      const data = await registerDonation(payload);
      // Backend returns { msg: "Donation registered", data }
      if (data?.msg === 'Donation registered') {
        setSuccessCard({
          ...payload,
          id: data?.data?._id,
        });
      } else {
        alert(data?.msg || 'Donation registration failed');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to connect to server. Please make sure the backend server is running.');
    }
  };

  return (
    <div className="donation-portal">
      {/* Hero */}
      <section className="donation-hero">
        <div className="hero-background" />
        <div className="hero-content">
          <h1 className="hero-title">
            <FaHeart className="hero-icon" />
            Blood Donation Registration
          </h1>
          <p className="hero-subtitle">
            Be the reason for someone’s heartbeat. Register to donate blood and help save lives.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Donors</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">150K+</span>
              <span className="stat-label">Lives Saved</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Hospitals</span>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section style={{ padding: '3rem 1rem', maxWidth: 960, margin: '0 auto' }}>
        <div className="form-card" style={{ background: '#fff', borderRadius: 16, boxShadow: 'var(--shadow-lg)', padding: '1.5rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 0 }}>
            <FaTint style={{ color: 'var(--primary-red)' }} /> Donor Details
          </h2>
          <form onSubmit={handleSubmit} className="donation-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <div className="input-wrapper">
                  <FaUser className="input-icon" />
                  <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Blood Group *</label>
                <input name="bloodGroup" placeholder="e.g., A+" value={formData.bloodGroup} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Contact Number *</label>
                <div className="input-wrapper">
                  <FaPhone className="input-icon" />
                  <input name="contact" placeholder="10-digit mobile" value={formData.contact} onChange={handleChange} pattern="[0-9]{10}" required />
                </div>
              </div>
              <div className="form-group">
                <label>Donation Date *</label>
                <input name="donationDate" type="date" value={formData.donationDate} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group" style={{ flex: 2 }}>
                <label>Select Hospital *</label>
                <div className="input-wrapper">
                  <FaHospital className="input-icon" />
                  <select name="hospitalId" value={formData.hospitalId} onChange={handleChange} required>
                    <option value="">Choose a hospital (from Healthcare Camps)</option>
                    {hospitals.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>
                {selectedHospital && (
                  <div className="hospital-hint">
                    <span><FaMapMarkerAlt /> {selectedHospital.address}</span>
                    <span><FaClock /> {selectedHospital.time}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">
                <FaHeart /> Register to Donate
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Success Card */}
      {successCard && (
        <section style={{ padding: '0 1rem 4rem' }}>
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div className="success-card">
              <div className="success-header">
                <div className="success-icon"><FaHeart /></div>
                <h3>Thank you for registering!</h3>
                <p>Here are your donation details. We’ll also contact you at <strong>{successCard.contact}</strong>.</p>
              </div>
              <div className="success-grid">
                <div className="success-item">
                  <span className="label">Donor</span>
                  <span className="value">{successCard.name}</span>
                </div>
                <div className="success-item">
                  <span className="label">Blood Group</span>
                  <span className="value">{successCard.bloodGroup}</span>
                </div>
                <div className="success-item">
                  <span className="label">Date</span>
                  <span className="value">{successCard.donationDate}</span>
                </div>
                <div className="success-item">
                  <span className="label">Hospital</span>
                  <span className="value">{successCard.hospital}</span>
                </div>
                <div className="success-item">
                  <span className="label">Location</span>
                  <span className="value">{successCard.location}</span>
                </div>
                <div className="success-item">
                  <span className="label">Suggested Time</span>
                  <span className="value">{successCard.time}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default BloodDonation;
