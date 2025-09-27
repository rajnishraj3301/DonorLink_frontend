import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import './TypesOfDonation.css';

const types = [
  {
    id: 1,
    title: 'Whole Blood',
    subtitle: 'Complete Donation',
    description: 'The most common and versatile donation type. Your whole blood can be separated into red cells, plasma, and platelets to help multiple patients.',
    emoji: '🩸',
    duration: '45-60 min',
    frequency: 'Every 8 weeks',
    benefits: ['Helps 3 patients', 'Most needed', 'Quick process'],
    color: 'red',
    stats: { saves: '3 lives', time: '45 min', recovery: '1 day' }
  },
  {
    id: 2,
    title: 'Platelet',
    subtitle: 'Apheresis Donation',
    description: 'Platelets help blood clot and are crucial for cancer patients and those undergoing surgery. Only platelets are collected.',
    emoji: '🔬',
    duration: '2-3 hours',
    frequency: 'Every 2 weeks',
    benefits: ['Cancer patient lifeline', 'Surgery support', 'Immediate impact'],
    color: 'blue',
    stats: { saves: '2 lives', time: '2 hours', recovery: '24 hours' }
  },
  {
    id: 3,
    title: 'Plasma',
    subtitle: 'Liquid Gold',
    description: 'Plasma carries antibodies and proteins essential for immune function. Critical for trauma patients and immune disorders.',
    emoji: '💧',
    duration: '1-2 hours',
    frequency: 'Every 2 weeks',
    benefits: ['Immune support', 'Trauma care', 'Antibody rich'],
    color: 'yellow',
    stats: { saves: '4 lives', time: '90 min', recovery: '4 hours' }
  },
  {
    id: 4,
    title: 'Double Red',
    subtitle: 'Power Red',
    description: 'Two units of red blood cells are collected while plasma and platelets are returned to you. Perfect for trauma and surgery.',
    emoji: '⭕',
    duration: '1.5 hours',
    frequency: 'Every 16 weeks',
    benefits: ['Double impact', 'Trauma ready', 'Surgery essential'],
    color: 'orange',
    stats: { saves: '6 lives', time: '90 min', recovery: '2 days' }
  }
];

const TypesOfDonation = () => {
  const [activeCard, setActiveCard] = useState(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="modern-types-section" ref={ref}>
      <div className="types-header">
        <div className="header-badge">
          <span className="badge-icon">🩸</span>
          <span className="badge-text">Donation Types</span>
        </div>
        
        <h2 className="types-title">
          Choose Your <span className="title-highlight">Impact</span>
        </h2>
        
        <p className="types-subtitle">
          Every donation type saves lives in different ways. Find the perfect match for your schedule and make maximum impact.
        </p>
      </div>

      <div className="types-grid">
        {types.map((type, index) => (
          <div 
            key={type.id}
            className={`modern-type-card ${type.color} ${activeCard === type.id ? 'active' : ''} ${inView ? 'visible' : ''}`}
            style={{ animationDelay: `${index * 0.15}s` }}
            onMouseEnter={() => setActiveCard(type.id)}
            onMouseLeave={() => setActiveCard(null)}
          >
            {/* Card Header */}
            <div className="card-header">
              <div className="type-emoji">{type.emoji}</div>
              <div className="type-titles">
                <h3 className="type-title">{type.title}</h3>
                <span className="type-subtitle">{type.subtitle}</span>
              </div>
              <div className="card-corner-decoration"></div>
            </div>

            {/* Quick Stats */}
            <div className="quick-stats">
              <div className="stat-item">
                <span className="stat-icon">❤️</span>
                <span className="stat-text">{type.stats.saves}</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">⏱️</span>
                <span className="stat-text">{type.stats.time}</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🔄</span>
                <span className="stat-text">{type.stats.recovery}</span>
              </div>
            </div>

            {/* Description */}
            <p className="type-description">{type.description}</p>

            {/* Benefits */}
            <div className="benefits-list">
              {type.benefits.map((benefit, idx) => (
                <div key={idx} className="benefit-item">
                  <span className="benefit-check">✅</span>
                  <span className="benefit-text">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Donation Info */}
            <div className="donation-info">
              <div className="info-row">
                <span className="info-label">Duration:</span>
                <span className="info-value">{type.duration}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Frequency:</span>
                <span className="info-value">{type.frequency}</span>
              </div>
            </div>

            {/* CTA Button */}
            <button className="donate-type-btn">
              <span className="btn-text">Choose This Type</span>
              <span className="btn-arrow">→</span>
            </button>

            {/* Hover Effect Overlay */}
            <div className="card-overlay"></div>
            
            {/* Background Pattern */}
            <div className="card-bg-pattern"></div>
          </div>
        ))}
      </div>

      {/* Bottom CTA Section */}
      <div className="types-cta">
        <div className="cta-content">
          <h3 className="cta-title">Not Sure Which Type?</h3>
          <p className="cta-text">Our medical team will help you choose the best donation type based on your health and preferences.</p>
          <button className="consultation-btn">
            <span className="consultation-icon">🩺</span>
            <span className="consultation-text">Get Free Consultation</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TypesOfDonation;
