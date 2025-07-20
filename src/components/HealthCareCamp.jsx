import React, { useState } from 'react';
import './BackgroundSection.css';

function HealthCareCamp() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    contact: '',
    location: '',
    symptoms: '',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Healthcare Camp Registration Submitted');
    console.log(formData);
  };

  return (
    <div className="fullscreen-background">
      <div className="overlay-section">
        <div className="section-content">
          <h2>HealthCare Camp Registration</h2>
          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Full Name" onChange={handleChange} required />
            <input name="age" type="number" placeholder="Age" onChange={handleChange} required />
            <input name="contact" placeholder="Contact Number" onChange={handleChange} required />
            <input name="location" placeholder="Location" onChange={handleChange} required />
            <textarea name="symptoms" placeholder="Symptoms / Issues" onChange={handleChange} />
            <button type="submit">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default HealthCareCamp;
