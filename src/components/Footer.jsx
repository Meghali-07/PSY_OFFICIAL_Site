import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FOOTER_CONTACT, SOCIAL_LINKS } from '../data/constants';
import './Footer.css';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const footer = document.querySelector('.site-footer');
    if (footer) {
      observer.observe(footer);
    }

    return () => {
      if (footer) {
        observer.unobserve(footer);
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  };

  return (
    <footer className={`site-footer site-footer-premium ${isVisible ? 'footer-visible' : ''}`} id="contact">
      {/* Decorative Wave */}
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="footer-container footer-container-premium">
        {/* Column 1: About Us */}
        <div className="footer-column footer-about" data-animation="fade-in-up">
          <div className="footer-logo">
            <img src="/images/logo.jpeg" alt="PSY Maison Works" />
            <h3>PSY Maison Works</h3>
          </div>
          <p className="footer-description">
            Creating value where others see challenges. We revive India's
            underutilized real estate into vibrant, functional developments.
          </p>
          <div className="social-icons social-icons-premium">
            {SOCIAL_LINKS.map((social, index) => (
              <a 
                href="#" 
                key={social.label} 
                aria-label={social.label}
                className="social-link"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <i className={social.icon}></i>
                <span className="social-tooltip">{social.label}</span>
              </a>
            ))}
          </div>
          <div className="footer-badges">
            <span className="badge">
              <i className="fas fa-shield-alt"></i>
              Trusted
            </span>
            <span className="badge">
              <i className="fas fa-check-circle"></i>
              Verified
            </span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column footer-links" data-animation="fade-in-up" data-delay="0.1">
          <h3 className="footer-heading">
            <span className="heading-icon">
              <i className="fas fa-link"></i>
            </span>
            Quick Links
          </h3>
          <ul className="footer-list">
            <li>
              <a onClick={() => handleNavigation('/')}>
                <i className="fas fa-chevron-right"></i>Home
              </a>
            </li>
            <li>
              <a onClick={() => handleNavigation('/about')}>
                <i className="fas fa-chevron-right"></i>About Us
              </a>
            </li>
            <li>
              <a onClick={() => handleNavigation('/projects')}>
                <i className="fas fa-chevron-right"></i>Projects
              </a>
            </li>
            <li>
              <a onClick={() => handleNavigation('/blog')}>
                <i className="fas fa-chevron-right"></i>Blog
              </a>
            </li>
            <li>
              <a onClick={() => handleNavigation('/contact')}>
                <i className="fas fa-chevron-right"></i>Contact
              </a>
            </li>
          </ul>
          <div className="footer-cta">
            <a onClick={() => handleNavigation('/projects')} className="cta-button">
              <span>View Projects</span>
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-column footer-contact" data-animation="fade-in-up" data-delay="0.2">
          <h3 className="footer-heading">
            <span className="heading-icon">
              <i className="fas fa-address-book"></i>
            </span>
            Contact Info
          </h3>
          <ul className="footer-contact-list">
            <li className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <span>{FOOTER_CONTACT.address}</span>
            </li>
            <li className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-phone"></i>
              </div>
              <a href={`tel:${FOOTER_CONTACT.phone1}`}>{FOOTER_CONTACT.phone1}</a>
            </li>
            <li className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <a href={`mailto:${FOOTER_CONTACT.email}`}>{FOOTER_CONTACT.email}</a>
            </li>
          </ul>
          <div className="business-hours">
            <h4>
              <i className="fas fa-clock"></i>
              Business Hours
            </h4>
            <p>Monday - Saturday: 10:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom footer-bottom-premium">
        <div className="footer-bottom-content">
          <p className="copyright">
            © 2025 <span className="company-name">PSY Maison Works</span>. All Rights Reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span className="separator">•</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button 
        className="scroll-to-top"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <i className="fas fa-arrow-up"></i>
        <div className="scroll-glow"></div>
      </button>
    </footer>
  );
};

export default Footer;