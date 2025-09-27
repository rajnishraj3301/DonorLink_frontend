import React, { useEffect, useState, useCallback, useRef } from 'react';
import { FaHospital, FaClock, FaGlobe, FaUsers, FaHeart, FaDatabase, FaTachometerAlt, FaCheckCircle } from 'react-icons/fa';
import './Home.css';
import TypesOfDonation from '../features/TypesOfDonation.jsx';
import OurServices from '../features/OurServices.jsx';
import Testimonial from '../info/Testimonial.jsx';
import BloodStats from '../features/BloodStats.jsx';

// Enhanced slides data with more engaging content
const slides = [
  {
    id: 1,
    image: '/slides/slide1.png',
    heading: '🩸 Save Lives, Be a Hero',
    subheading: 'Every donation can save up to 3 lives. Join 50,000+ heroes making a difference today.',
    showButton: true,
    urgencyText: '2.3M people need blood daily',
    stats: { donors: '50K+', lives: '150K+', hospitals: '500+'},
  },
  {
    id: 2,
    image: '/slides/slide2.png',
    heading: '🚀 Instant Blood Finder',
    subheading: 'Find blood instantly, locate nearby banks, register as a donor - all in one platform.',
    showButton: true,
    date: '24/7 Available',
    stats: { response: '<2min', banks: '500+', availability: '99.9%' },
  },
  {
    id: 3,
    image: '/slides/slide3.png',
    heading: '🏥 Emergency? We Got You!',
    subheading: 'Critical shortage alerts, real-time inventory, immediate donor notifications.',
    showButton: true,
    urgencyText: 'Someone needs blood every 2 seconds',
    stats: { emergency: '24/7', response: '< 1hr', network: 'Global' },
  },
];

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="floating-particles">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className={`particle particle-${i % 3}`}
          style={{
            animationDelay: `${i * 0.5}s`,
            left: `${Math.random() * 100}%`,
          }}
        >
          {i % 3 === 0 ? '❤️' : i % 3 === 1 ? '🩸' : '✨'}
        </div>
      ))}
    </div>
  );
};

// Immersive slideshow component
const Slideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const currentSlide = slides[currentIndex];
  const slideIntervalRef = useRef(null);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const getStatIcon = useCallback((key) => {
    switch (key.toLowerCase()) {
      case 'emergency':
      case 'hospitals':
        return <FaHospital />;
      case 'response':
        return <FaClock />;
      case 'network':
        return <FaGlobe />;
      case 'donors':
        return <FaUsers />;
      case 'lives':
        return <FaHeart />;
      case 'banks':
        return <FaDatabase />;
      case 'availability':
        return <FaCheckCircle />;
      default:
        return <FaTachometerAlt />; // Default icon for any unmapped stats
    }
  }, []);

  // Handlers defined before effects to avoid TDZ issues
  const handleSlideChange = useCallback((type) => {
    setIsTransitioning(true);
    if (type === 'next') {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    } else {
      setDirection(-1);
      setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }
    setTimeout(() => setIsTransitioning(false), 800);
  }, []);

  const goToSlide = useCallback((index) => {
    if (index !== currentIndex) {
      setIsTransitioning(true);
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
      setTimeout(() => setIsTransitioning(false), 800);
    }
  }, [currentIndex]);

  // Scroll parallax effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!isHovered) {
      slideIntervalRef.current = setInterval(() => {
        handleSlideChange('next');
      }, 6000); // Increased interval for better UX
    }
    return () => {
      if (slideIntervalRef.current) {
        clearInterval(slideIntervalRef.current);
      }
    };
  }, [currentIndex, isHovered, handleSlideChange]);

  // Keyboard navigation for accessibility
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        handleSlideChange('next');
      } else if (e.key === 'ArrowLeft') {
        handleSlideChange('prev');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSlideChange]);

  // handlers moved above

  return (
    <div 
      className="slideshow-container"
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero slideshow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={(e) => { touchStartX.current = e.changedTouches[0].clientX; }}
      onTouchEnd={(e) => {
        touchEndX.current = e.changedTouches[0].clientX;
        const delta = (touchEndX.current ?? 0) - (touchStartX.current ?? 0);
        if (Math.abs(delta) > 50) {
          handleSlideChange(delta < 0 ? 'next' : 'prev');
        }
      }}
      style={{
        transform: `translateY(${scrollY * 0.3}px)`,
      }}
    >
      <FloatingParticles />
      
      {/* Background with parallax effect */}
      <div 
        className="slide-background"
        style={{
          backgroundImage: `url(${currentSlide.image})`,
          transform: `scale(1.1) translate(${(mousePosition.x - 50) * 0.02}px, ${(mousePosition.y - 50) * 0.02}px)`,
        }}
      />

      {/* Gradient overlay with dynamic colors */}
      <div 
        className={`slide-overlay slide-${currentIndex}`}
        style={{
          background: `radial-gradient(ellipse at ${mousePosition.x}% ${mousePosition.y}%, 
            rgba(255, 75, 75, 0.8) 0%, 
            rgba(0, 0, 0, 0.7) 70%)`
        }}
      >
        <div className={`slide-content ${isTransitioning ? 'transitioning' : ''}`}>
          {/* Stats bar */}
          <div className="stats-bar">
            {Object.entries(currentSlide.stats).map(([key, value], idx) => (
              <div key={key} className="stat-item" style={{ animationDelay: `${idx * 0.2}s` }}>
                <span className="stat-icon" aria-hidden="true">{getStatIcon(key)}</span>
                <span className="stat-value">{value}</span>
                <span className="stat-label">{key}</span>
              </div>
            ))}
          </div>

          {/* Main content */}
          <h1 className="slide-heading" aria-live="polite">
            {currentSlide.heading}
          </h1>
          
          <p className="slide-subheading">
            {currentSlide.subheading}
          </p>

          {/* Urgency indicator */}
          {currentSlide.urgencyText && (
            <div className="urgency-indicator">
              <div className="pulse-dot"></div>
              <span>{currentSlide.urgencyText}</span>
            </div>
          )}

          {/* Enhanced CTA buttons */}
          {currentSlide.showButton && (
            <div className="cta-buttons">
              <button 
                className="primary-btn"
                onClick={() => window.location.href = "/login"}
              >
                <span className="btn-text">Start Saving Lives</span>
                <div className="btn-shine"></div>
              </button>
              
              <button className="secondary-btn">
                <span className="btn-text">Learn More</span>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          )}

          {/* Live indicators */}
          <div className="live-indicators" >
            <div className="live-indicator">
              <div className="live-dot"></div>
              <span>🏥 {Math.floor(Math.random() * 50 + 150)} hospitals connected</span>
            </div>
            <div className="live-indicator">
              <div className="live-dot"></div>
              <span>👥 {Math.floor(Math.random() * 20 + 80)} donors online now</span>
            </div>
          </div>
        </div>

        {/* Enhanced navigation */}
        <div className="slide-navigation">
          <div className="nav-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`nav-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              >
                <div className="dot-progress"></div>
              </button>
            ))}
          </div>
        
        </div>
        {/* Arrow controls */}
        <div className="arrow-controls" aria-hidden="false">
          <button
            className="arrow-btn"
            aria-label="Previous slide"
            onClick={() => handleSlideChange('prev')}
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className="arrow-btn"
            aria-label="Next slide"
            onClick={() => handleSlideChange('next')}
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Slide progress indicator */}
      <div className="slide-progress">
        <div 
          className="progress-bar"
          style={{ width: `${((currentIndex + 1) / slides.length) * 100}%` }}
        ></div>
      </div>
      {/* Scroll cue */}
      <a href="#stats" className="scroll-cue" aria-label="Scroll to statistics section">
        <span className="scroll-cue-icon">↓</span>
      </a>
    </div>
  );
};

// Enhanced Home component with scroll animations
const Home = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const homeRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (homeRef.current) {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollTop / docHeight;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reveal-on-scroll for sections
  useEffect(() => {
    const sections = document.querySelectorAll('.section-wrapper');
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          } else {
            entry.target.classList.remove('in-view');
          }
        });
      },
      { threshold: 0.15 }
    );
    sections.forEach((s) => s.classList.add('reveal'));
    sections.forEach((s) => observerRef.current.observe(s));
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="home-container" ref={homeRef}>
      {/* Scroll progress indicator */}
      <div className="scroll-progress">
        <div 
          className="progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        ></div>
      </div>

      <Slideshow />
      
      {/* Enhanced section wrappers with animations */}
      <section id="stats" className="section-wrapper stats-section">
        <BloodStats />
      </section>
      
      <section id="types" className="section-wrapper types-section">
        <TypesOfDonation />
      </section>
      
      <section id="services" className="section-wrapper services-section">
        <OurServices />
      </section>
      
      <section id="testimonials" className="section-wrapper testimonial-section">
        <Testimonial />
      </section>
    </div>
  );
};

export default Home;
