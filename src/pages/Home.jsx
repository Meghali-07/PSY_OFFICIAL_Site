import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Slideshow from '../components/Slideshow';
import Testimonials from '../components/Testimonials';
import { FEATURES } from '../data/constants';
import './Home.css';

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const heroRef = useRef(null);
  const cursorGlowRef = useRef(null);

  const slides = [
    './images/projectimg1.jpeg',
    './images/projectimg2.jpeg',
    './images/projectimg3.jpeg',
    './images/projectimg4.jpeg'
  ];

  useEffect(() => {
    // Hero entrance animation
    setTimeout(() => setIsHeroVisible(true), 100);

    // Advanced scroll animations with stagger
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay');
          if (delay) {
            entry.target.style.transitionDelay = delay + 's';
          }
          entry.target.classList.add('visible');
          
          // Add special effects for specific elements
          if (entry.target.classList.contains('feature-card')) {
            entry.target.style.animationDelay = `${parseFloat(delay || 0)}s`;
          }
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('[data-animation]').forEach(el => observer.observe(el));

    // Parallax effect for hero
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    // Mouse move effect for cursor glow
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.left = `${e.clientX}px`;
        cursorGlowRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    // Floating animation for decorative elements
    const floatingElements = document.querySelectorAll('.floating-shape');
    floatingElements.forEach((el, index) => {
      el.style.animationDelay = `${index * 0.5}s`;
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <main className="home-main">
      {/* Cursor Glow Effect */}
      <div className="cursor-glow" ref={cursorGlowRef}></div>

      {/* Floating Decorative Shapes */}
      <div className="floating-shapes">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {/* 1. PREMIUM HERO SECTION */}
      <section className={`hero hero-premium ${isHeroVisible ? 'hero-visible' : ''}`} ref={heroRef}>
        <Slideshow slides={slides} />
        <div className="hero-overlay hero-overlay-premium"></div>
        
        {/* Animated Particles */}
        <div className="hero-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}></div>
          ))}
        </div>

        <div className="hero-content hero-content-premium">
          {/* <div className="hero-badge">
            <span className="badge-icon">✦</span>
            <span className="badge-text">Premium Real Estate Solutions</span>
          </div> */}
          
          <h1 className="hero-title">
            <span className="title-line">Transforming</span>
            <span className="title-line title-highlight">Potential</span>
            <span className="title-line">into Perfection</span>
          </h1>
          
          <p className="hero-description">
            We see value where others see challenges, reviving India's
            underutilized real estate into vibrant, functional developments.
          </p>
          
          <div className="hero-cta-group">
            <Link to="/projects" className="hero-cta-btn hero-cta-primary">
              <span className="btn-text">Explore Our Projects</span>
              <span className="btn-icon">→</span>
              <div className="btn-glow"></div>
            </Link>
            <Link to="/contact" className="hero-cta-btn hero-cta-secondary">
              <span className="btn-text">Get in Touch</span>
              <span className="btn-icon">✉</span>
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="scroll-indicator">
            <div className="scroll-mouse">
              <div className="scroll-wheel"></div>
            </div>
            <span className="scroll-text">Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* 2. PREMIUM ABOUT US TEASER */}
      <section className="home-section about-teaser about-teaser-premium">
        <div className="section-decoration">
          <div className="decoration-line"></div>
        </div>
        
        <div className="container home-grid">
          <div className="about-teaser-image" data-animation="fade-in-up">
            <div className="image-wrapper">
              <img src="/images/bgpic4.jpg" alt="Modern building architecture" />
              <div className="image-overlay"></div>
              <div className="image-frame"></div>
              <div className="image-shine"></div>
            </div>
          </div>
          
          <div
            className="about-teaser-text"
            data-animation="fade-in-up"
            data-delay="0.2"
          >
            <div className="pill-heading pill-premium">
              <span className="pill-icon">◆</span>
              <span>Who We Are</span>
            </div>
            <h2 className="section-heading-premium">
              Unlocking Hidden Value in 
              <span className="heading-highlight"> Real Estate</span>
            </h2>
            <p className="section-description">
              At PSY Maison Works, we specialize in transforming stuck, stalled,
              or underutilized real estate assets across India. We don't just
              build structures; we restore trust and deliver renewed value to
              homebuyers, investors, and the community.
            </p>
            
            <Link to="/about" className="btn-primary btn-premium">
              <span className="btn-text">Learn More About Us</span>
              <span className="btn-arrow">→</span>
              <div className="btn-shine"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PREMIUM FEATURED PROJECT */}
      <section
        className="home-section featured-project featured-project-premium"
        data-animation="fade-in-up"
      >
        <div className="container">
          <div className="section-header-center" data-animation="fade-in-up">
            <div className="pill-heading pill-premium">
              <span className="pill-icon">★</span>
              <span>Featured Project</span>
            </div>
            <h2 className="section-heading-premium">
              Our Latest <span className="heading-highlight">Success Story</span>
            </h2>
          </div>

          <div className="project-card project-card-premium" data-animation="fade-in-up" data-delay="0.2">
            <div className="project-card-image">
              <img src="/images/projectimg1.jpeg" alt="Orion Galaxy Project" />
              <div className="project-image-overlay"></div>
              <div className="project-badge">
                <span className="badge-status">Completed</span>
              </div>
            </div>
            
            <div className="project-card-content">
              <h3 className="project-title">Orion Galaxy</h3>
              <p className="project-location">
                <i className="fas fa-map-marker-alt"></i> Sector 68, Gurugram
              </p>
              <p className="project-description">
                Once a delayed and stuck project, Orion Galaxy has been
                successfully revived and completed by PSY. This premium
                commercial and lifestyle hub now stands as a symbol of
                successful turnaround and timely delivery.
              </p>
              
              <div className="project-features">
                <div className="project-feature-item">
                  <i className="fas fa-building"></i>
                  <span>Commercial Hub</span>
                </div>
                <div className="project-feature-item">
                  <i className="fas fa-check-circle"></i>
                  <span>100% Completed</span>
                </div>
                <div className="project-feature-item">
                  <i className="fas fa-users"></i>
                  <span>500+ Units</span>
                </div>
              </div>
              
              <Link to="/projects" className="btn-secondary btn-premium">
                <span className="btn-text">View Project Details</span>
                <span className="btn-arrow">→</span>
                <div className="btn-shine"></div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PREMIUM KEY FEATURES SECTION */}
      <section className="home-section features-section features-section-premium">
        <div className="container">
          <div className="section-header-center" data-animation="fade-in-up">
            <div className="pill-heading pill-premium">
              <span className="pill-icon">◆</span>
              <span>Why Choose Us</span>
            </div>
            <h2 className="section-heading-premium">
              Our Core <span className="heading-highlight">Strengths</span>
            </h2>
            <p className="section-subtitle">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </div>
          
          <div className="features-grid features-grid-premium">
            {FEATURES.map((feature, index) => (
              <div
                key={index}
                className="feature-card feature-card-premium"
                data-animation="fade-in-up"
                data-delay={`${(index + 1) * 0.1}`}
              >
                <div className="feature-icon-wrapper">
                  <i className={feature.icon}></i>
                  <div className="icon-glow"></div>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-number">0{index + 1}</div>
                <div className="feature-hover-effect"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <Testimonials />

      {/* 6. PREMIUM LOCATION TEASER */}
      <section className="home-section location-teaser location-teaser-premium">
        <div className="container home-grid">
          <div className="location-teaser-text" data-animation="fade-in-up">
            <div className="pill-heading pill-premium">
              <span className="pill-icon">📍</span>
              <span>Visit Us</span>
            </div>
            <h2 className="section-heading-premium">
              Our <span className="heading-highlight">Headquarters</span>
            </h2>
            <p className="section-description">
              Connect with our team of experts at our head office in the heart
              of Gurugram's commercial district. We're ready to discuss your
              next venture.
            </p>
            
            <div className="location-info">
              <div className="location-info-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <span className="info-label">Address</span>
                  <span className="info-value">18th Floor, M3M Broadway, Sector 71, Gurugram</span>
                </div>
              </div>
              <div className="location-info-item">
                <i className="fas fa-clock"></i>
                <div>
                  <span className="info-label">Working Hours</span>
                  <span className="info-value">Mon - Sat: 10:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>
            
            <Link to="/contact" className="btn-primary btn-premium">
              <span className="btn-text">View Full Location</span>
              <span className="btn-arrow">→</span>
              <div className="btn-shine"></div>
            </Link>
          </div>
          
          <div
            className="location-image-stack location-image-stack-premium"
            data-animation="fade-in-up"
            data-delay="0.2"
          >
            <div className="image-stack-wrapper">
              <img src="/images/officeimg.jpeg" alt="Office 1" />
              <img src="/images/officeimg2.jpeg" alt="Office 2" />
              <img src="/images/officeimg3.jpeg" alt="Office 3" />
              <div className="stack-glow"></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;