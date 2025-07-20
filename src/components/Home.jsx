import React from 'react';
import bloodDonationImg from '../assets/blood-donation.png';
import './Home.css'; // Make sure this CSS exists

function Home() {
  return (
    <div className="home-background">
      <div className="home-overlay">
        <div className="home-content">
          <h1>Welcome to Health Services Portal</h1>
          <p>This portal helps you register for healthcare camps and blood donation drives.</p>

          <img
            src={bloodDonationImg}
            alt="Donate Blood"
            className="donation-image"
          />

          <p className="image-caption">
            Be Grateful and Donate Blood — Give Blood. Save Lives.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
