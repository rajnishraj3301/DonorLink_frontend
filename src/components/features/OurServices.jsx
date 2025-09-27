import React from 'react';
import { useInView } from 'react-intersection-observer';
import './OurServices.css';

const services = [
  { 
    id: 1, 
    label: 'Blood Availability', 
    description: 'Find blood instantly from our network of 500+ hospitals',
    emoji: '🔍', 
    url: '/BloodAvailability',
    badge: 'Real-time',
    stats: '99.9% uptime'
  },
  { 
    id: 2, 
    label: 'Healthcare Camps', 
    description: 'Join organized health camps in your area',
    emoji: '🏥', 
    url: '/healthcare-camp',
    badge: 'Free',
    stats: '50+ locations'
  },
  { 
    id: 4, 
    label: 'Donor Portal', 
    description: 'Your personal donation history and rewards',
    emoji: '👤', 
    url: '/login',
    badge: 'Secure',
    stats: '50K+ users'
  },
  { 
    id: 5, 
    label: 'Register Camps', 
    description: 'Host your own voluntary blood donation camp',
    emoji: '📝', 
    url: '/register-voluntary-blood-camp',
    badge: 'Host',
    stats: 'Easy setup'
  },
];

const OurServices = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="modern-services-section" ref={ref}>
      <div className="services-header">
        <div className="header-badge">
          <span className="badge-icon">🎯</span>
          <span className="badge-text">Our Services</span>
        </div>
        
        <h2 className="services-title">
          Everything You Need in <span className="title-highlight">One Platform</span>
        </h2>
        
        <p className="services-subtitle">
          From finding blood to hosting camps, we've got you covered with our comprehensive suite of life-saving services.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <a 
            key={service.id}
            href={service.url} 
            className={`modern-service-card ${inView ? 'visible' : ''}`}
            style={{ 
              textDecoration: 'none', 
              color: 'inherit',
              animationDelay: `${index * 0.1}s`
            }}
          >
            <div className="service-badge">{service.badge}</div>
            
            <div className="service-icon">
              {service.emoji}
            </div>
            
            <div className="service-content">
              <h3 className="service-title">{service.label}</h3>
              <p className="service-description">{service.description}</p>
              
              <div className="service-stats">
                <span className="stats-icon">⚡</span>
                <span className="stats-text">{service.stats}</span>
              </div>
            </div>
            
            <div className="service-arrow">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            <div className="service-bg-pattern"></div>
          </a>
        ))}
      </div>

      {/* Quick Access CTA */}
      <div className="services-cta">
        <div className="cta-content">
          <h3 className="cta-title">Need Emergency Blood?</h3>
          <p className="cta-text">Get instant access to our emergency blood finder with real-time availability.</p>
          <a href="/BloodAvailability" className="emergency-btn">
            <span className="emergency-icon">🚨</span>
            <span className="emergency-text">Emergency Access</span>
            <div className="btn-pulse"></div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default OurServices;
