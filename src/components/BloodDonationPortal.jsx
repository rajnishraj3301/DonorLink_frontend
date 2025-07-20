import React, { useState } from 'react';
import './BackgroundSection.css';

function BloodDonation() {
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    contact: '',
    donationDate: '',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Blood Donation Registration Submitted');
    console.log(formData);
  };

  return (
    <div className="fullscreen-background">
      <div className="overlay-section">
        <div className="section-content">
          <h2>Blood Donation Registration</h2>
          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Full Name" onChange={handleChange} required />
            <input name="bloodGroup" placeholder="Blood Group (e.g., A+)" onChange={handleChange} required />
            <input name="contact" placeholder="Contact Number" onChange={handleChange} required />
            <input name="donationDate" type="date" onChange={handleChange} required />
            <button type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BloodDonation;
