import React, { useState, useEffect, useRef } from 'react';
import '../styles/projectsStyle.css';
import './Projects.css';

const Projects = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef(null);

  const slides = [
    '/images/projectimg1.jpeg',
    '/images/projectimg2.jpeg',
    '/images/projectimg5.jpeg',
    '/images/projectimg6.jpeg'
  ];

  const amenities = [
    'Modern Architecture',
    'Premium Retail Spaces',
    'Business Centers',
    'Ample Parking',
    'Security 24/7',
    'Power Backup'
  ];

  useEffect(() => {
    // Entrance animation
    setTimeout(() => setIsVisible(true), 100);

    // Auto-slide with progress
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, 5000);

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 2;
      });
    }, 100);

    // Mouse move effect
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-animation]').forEach(el => observer.observe(el));

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <main className="projects-main-premium">
      {/* Cursor Glow Effect */}
      <div 
        className="cursor-glow-projects" 
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      ></div>

      {/* Floating Particles */}
      <div className="floating-particles-projects">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="particle-projects" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 12}s`
          }}></div>
        ))}
      </div>

      <section className={`project-section project-section-premium ${isVisible ? 'section-visible' : ''}`} ref={sectionRef}>
        {/* Premium Header */}
        <div className="project-header-premium" data-animation="fade-in-up">
          <div className="pill-heading pill-premium-projects">
            <span className="pill-icon">★</span>
            <span>Featured Project</span>
          </div>
          <h1 className="project-main-title">
            Our <span className="title-highlight-projects">Success Story</span>
          </h1>
          <p className="project-subtitle">Transforming vision into reality</p>
        </div>

        <div className="project-container project-container-premium">
          {/* Left Column: Premium Image Slider */}
          <div className={`project-slideshow project-slideshow-premium ${isExpanded ? 'sticky-mode' : ''}`} data-animation="fade-in-up">
            <div className="slideshow-wrapper">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`project-slide project-slide-premium ${index === currentSlide ? 'active' : ''}`}
                  style={{ backgroundImage: `url(${slide})` }}
                >
                  <div className="slide-overlay"></div>
                </div>
              ))}

              {/* Progress Bar */}
              <div className="slide-progress-bar">
                <div 
                  className="slide-progress-fill" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              {/* Navigation Buttons */}
              <button className="slide-nav slide-nav-premium prev" onClick={prevSlide}>
                <i className="fas fa-chevron-left"></i>
                <div className="nav-glow"></div>
              </button>
              <button className="slide-nav slide-nav-premium next" onClick={nextSlide}>
                <i className="fas fa-chevron-right"></i>
                <div className="nav-glow"></div>
              </button>

              {/* Slide Counter */}
              <div className="slide-counter">
                <span className="current-slide">{String(currentSlide + 1).padStart(2, '0')}</span>
                <span className="slide-separator">/</span>
                <span className="total-slides">{String(slides.length).padStart(2, '0')}</span>
              </div>

              {/* Dots Navigation */}
              <div className="slide-dots slide-dots-premium">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    className={`dot dot-premium ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  >
                    <div className="dot-inner"></div>
                  </button>
                ))}
              </div>

              {/* Completion Badge */}
              <div className="completion-badge">
                <i className="fas fa-check-circle"></i>
                <span>Completed</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Project Content */}
          <div className="project-content project-content-premium" data-animation="fade-in-up" data-delay="0.2">
            <div className="project-title-section">
              <h2 className="project-title-premium">Orion Galaxy</h2>
              <a
                href="https://www.google.com/maps/place/ORION+GALAXY+SEC-68+GURGAON/@28.3826946,77.048907,729m/data=!3m1!1e3!4m6!3m5!1s0x390d230e3cf493dd:0x57a778730a244b45!8m2!3d28.3834301!4d77.0487629!16s%2Fg%2F11g0g_j1g_!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MDcxMy4wIKXMDSoASAFQAw%3D%3D"
                className="project-location-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fas fa-map-marker-alt"></i>
                <span>Sector 68, Gurugram</span>
                <i className="fas fa-external-link-alt"></i>
              </a>
            </div>

            {/* Project Description */}
            <div className="project-description project-description-premium">
              <p className="description-text">
                Orion Galaxy is a premium commercial and lifestyle hub
                strategically located in Sector 68, Gurgaon. Once a delayed and
                stuck project, it has now been successfully revived,
                underwritten, and completed by PSY, a trusted name in real
                estate redevelopment and project execution.
              </p>

              <div 
                className={`more-content more-content-premium ${isExpanded ? 'expanded' : ''}`}
              >
                <p className="description-text">
                  With a vision to breathe new life into incomplete assets, PSY
                  took over Orion Galaxy and transformed it into a thriving
                  space for businesses, startups, retail, and lifestyle
                  ventures. The project now stands as a symbol of successful
                  turnaround, timely delivery, and world-class infrastructure.
                </p>
                <p className="description-text">
                  Orion Galaxy features modern commercial spaces, retail
                  outlets, and premium amenities — designed to meet the needs of
                  today's entrepreneurs and professionals. Located along the
                  fast-developing Sohna Road corridor, it offers excellent
                  connectivity, robust infrastructure, and a future-ready
                  ecosystem for growth.
                </p>

                {/* Amenities List */}
                <div className="amenities-section">
                  <h3 className="amenities-title">
                    <i className="fas fa-star"></i>
                    Key Amenities
                  </h3>
                  <div className="amenities-grid">
                    {amenities.map((amenity, index) => (
                      <div key={index} className="amenity-item">
                        <i className="fas fa-check-circle"></i>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className={`button-container button-container-premium ${isExpanded ? 'expanded' : ''}`}>
                <button 
                  className="read-more-btn read-more-btn-premium" 
                  onClick={toggleReadMore}
                >
                  <span className="btn-text">{isExpanded ? 'Show Less' : 'Read More'}</span>
                  <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} btn-icon`}></i>
                  <div className="btn-shine"></div>
                </button>
                
                <a
                  href="/Brochure/Brochure.pdf"
                  className="download-btn download-btn-premium"
                  download
                >
                  <i className="fas fa-download btn-icon-left"></i>
                  <span className="btn-text">Download Brochure</span>
                  <div className="btn-shine"></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Projects;