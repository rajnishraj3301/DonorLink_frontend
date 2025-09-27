import React, { useEffect, useRef } from 'react';
import { FaHeart, FaTint, FaUsers, FaHospital, FaShieldAlt, FaHandHolding, FaAward, FaGlobe, FaPhone, FaEnvelope, FaMapMarkerAlt, FaStar, FaCheckCircle, FaUser } from 'react-icons/fa';
import './About.css';

const About = () => {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = React.useState(false);
  const [animatedStats, setAnimatedStats] = React.useState({
    lives: 0,
    donors: 0,
    locations: 0,
    years: 0
  });

  const stats = [
    { icon: <FaHeart />, number: 12500, label: 'Lives Saved', color: '#ef4444' },
    { icon: <FaUsers />, number: 8200, label: 'Active Donors', color: '#10b981' },
    { icon: <FaHospital />, number: 75, label: 'Partner Hospitals', color: '#3b82f6' },
    { icon: <FaGlobe />, number: 5, label: 'Years Serving', color: '#f59e0b' }
  ];

  const values = [
    {
      icon: <FaHeart />,
      title: 'Compassion',
      description: 'We believe in the power of human kindness and the desire to help others in need.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Safety First',
      description: 'Ensuring the highest safety standards for both donors and recipients is our priority.'
    },
    {
      icon: <FaUsers />,
      title: 'Community',
      description: 'Building a strong network of caring individuals united by the common goal of saving lives.'
    },
    {
      icon: <FaHandHolding />,
      title: 'Accessibility',
      description: 'Making blood donation convenient and accessible to everyone, everywhere.'
    },
    {
      icon: <FaAward />,
      title: 'Excellence',
      description: 'Maintaining the highest quality standards in blood collection, storage, and distribution.'
    },
    {
      icon: <FaTint />,
      title: 'Transparency',
      description: 'Providing clear information about our processes, impact, and how donations are used.'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Medical Director',
      image: '/api/placeholder/150/150',
      description: '15+ years in hematology and transfusion medicine'
    },
    {
      name: 'Michael Chen',
      role: 'Operations Manager',
      image: '/api/placeholder/150/150',
      description: 'Expert in blood bank operations and logistics'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Community Outreach',
      image: '/api/placeholder/150/150',
      description: 'Passionate about building donor communities'
    }
  ];

  const achievements = [
    'ISO 9001:2015 Quality Management Certified',
    'AABB (American Association of Blood Banks) Accredited',
    'Winner of National Blood Service Excellence Award 2023',
    '99.8% Safety Record Maintained',
    '24/7 Emergency Blood Supply Available'
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          animateStats();
        }
      },
      { threshold: 0.1 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateStats = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    
    stats.forEach((stat, index) => {
      const increment = stat.number / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.number) {
          current = stat.number;
          clearInterval(timer);
        }
        
        setAnimatedStats(prev => ({
          ...prev,
          [index === 0 ? 'lives' : index === 1 ? 'donors' : index === 2 ? 'locations' : 'years']: Math.floor(current)
        }));
      }, stepDuration);
    });
  };

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-background">
          <div className="floating-element heart-1"><FaHeart /></div>
          <div className="floating-element tint-1"><FaTint /></div>
          <div className="floating-element heart-2"><FaHeart /></div>
          <div className="floating-element tint-2"><FaTint /></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            <FaHeart className="title-icon" />
            About Our Mission
          </h1>
          <p className="hero-subtitle">
            Connecting hearts, saving lives through the power of blood donation. 
            We're building a healthier community one donation at a time.
          </p>
          <div className="hero-cta">
            <button className="cta-primary">
              <FaHandHolding />
              Join Our Mission
            </button>
            <button className="cta-secondary">
              <FaPhone />
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <div className="about-content">
        {/* Mission Statement */}
        <section className="mission-section">
          <div className="section-header">
            <h2 className="section-title">Our Mission</h2>
            <p className="section-subtitle">
              Dedicated to saving lives through innovative blood donation solutions
            </p>
          </div>
          
          <div className="mission-content">
            <div className="mission-text">
              <div className="mission-card">
                <h3>What We Do</h3>
                <p>
                  Our platform revolutionizes blood donation by connecting donors with recipients in need. 
                  We provide real-time blood availability information, organize donation camps, and ensure 
                  safe, efficient blood collection and distribution.
                </p>
              </div>
              
              <div className="mission-card">
                <h3>Our Vision</h3>
                <p>
                  To create a world where no life is lost due to blood shortage. We envision a future 
                  where blood donation is seamless, accessible, and integrated into daily life, powered 
                  by technology and driven by compassion.
                </p>
              </div>
              
              <div className="mission-card">
                <h3>Our Impact</h3>
                <p>
                  Since our inception, we've facilitated thousands of life-saving donations, built partnerships 
                  with medical institutions, and created a thriving community of donors committed to making a difference.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-section" ref={statsRef}>
          <h2 className="section-title text-white text-center">Our Impact in Numbers</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="stat-icon" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <div className="stat-number" style={{ color: stat.color }}>
                  {statsVisible ? (
                    index === 0 ? animatedStats.lives :
                    index === 1 ? animatedStats.donors :
                    index === 2 ? animatedStats.locations :
                    animatedStats.years
                  ) : 0}
                  {index === 0 || index === 1 ? '+' : ''}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="values-section">
          <div className="section-header">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="achievements-section">
          <div className="section-header">
            <h2 className="section-title">Our Achievements</h2>
            <p className="section-subtitle">
              Recognition of our commitment to excellence
            </p>
          </div>
          
          <div className="achievements-list">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-item" style={{ animationDelay: `${index * 0.1}s` }}>
                <FaCheckCircle className="achievement-icon" />
                <span className="achievement-text">{achievement}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="team-section">
          <div className="section-header">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              Dedicated professionals committed to saving lives
            </p>
          </div>
          
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="team-image">
                  <div className="image-placeholder">
                    <FaUser className="placeholder-icon" />
                  </div>
                </div>
                <div className="team-info">
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="contact-section">
          <div className="section-header">
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle">
              Have questions? We're here to help
            </p>
          </div>
          
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <h3>Call Us</h3>
              <p>+1 (555) 123-4567</p>
              <p>Available 24/7 for emergencies</p>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <h3>Email Us</h3>
              <p>info@blooddonation.org</p>
              <p>We'll respond within 24 hours</p>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Visit Us</h3>
              <p>123 Healthcare Avenue</p>
              <p>Medical District, City 12345</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="final-cta">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Ready to Save Lives?</h2>
              <p>
                Join thousands of heroes who have already made a difference. 
                Your donation can save up to 3 lives.
              </p>
            </div>
            <div className="cta-buttons">
              <button className="cta-donate">
                <FaHeart />
                Donate Now
              </button>
              <button className="cta-volunteer">
                <FaUsers />
                Become a Volunteer
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
