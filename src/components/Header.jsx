import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/constants';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  // Handle scroll effect and progress bar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Calculate scroll progress
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = 'manual';
    }
  };

  return (
    <>
      <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="header-container">
          {/* Premium Logo with Animation */}
          <NavLink 
            to="/" 
            className="logo logo-premium" 
            onClick={handleLinkClick}
          >
            <div className="logo-wrapper">
              <img src="/images/logo.jpeg" alt="PSY Maison Works Logo" />
              <div className="logo-glow"></div>
            </div>
          </NavLink>

          {/* Premium Navigation with Magnetic Effect */}
          <nav className={`main-nav ${isMenuOpen ? 'mobile-active' : ''}`}>
            <div className="nav-backdrop"></div>
            <ul className="nav-list">
              {NAV_LINKS.map((link, index) => (
                <li 
                  key={link.path} 
                  className="nav-item"
                  style={{ '--item-index': index }}
                >
                  <NavLink 
                    to={link.path} 
                    className={({ isActive }) => 
                      `nav-link ${isActive ? 'active' : ''}`
                    }
                    onClick={handleLinkClick}
                    onMouseEnter={() => setHoveredLink(link.path)}
                    onMouseLeave={() => setHoveredLink(null)}
                    end={link.path === '/'}
                  >
                    <div className="nav-link-content">
                      <i className={link.icon || getDefaultIcon(link.label)}></i>
                      <span className="nav-text">{link.label}</span>
                      <div className="nav-link-glow"></div>
                    </div>
                    <div className="nav-link-underline"></div>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Premium Hamburger with Animation */}
          <button 
            className={`hamburger ${isMenuOpen ? 'hamburger-active' : ''}`} 
            onClick={toggleMenu} 
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <div className="scroll-progress">
          <div 
            className="scroll-progress-bar"
            style={{ width: `${scrollProgress}%` }}
          ></div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="mobile-overlay" 
          onClick={toggleMenu}
          aria-hidden="true"
        ></div>
      )}
    </>
  );
};

// Helper function for icons
const getDefaultIcon = (label) => {
  const icons = {
    'home': 'fas fa-home',
    'about': 'fas fa-info-circle',
    'services': 'fas fa-cogs',
    'projects': 'fas fa-building',
    'blog': 'fas fa-blog',
    'contact': 'fas fa-envelope'
  };
  return icons[label.toLowerCase()] || 'fas fa-link';
};

export default Header;