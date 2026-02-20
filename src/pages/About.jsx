import React, { useEffect, useState, useRef } from 'react';
import '../styles/aboutStyle.css';
import './About.css';

const About = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    // Hero entrance animation
    setTimeout(() => setIsHeroVisible(true), 100);

    // Advanced number counter animation with easing
    const counters = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const target = +entry.target.getAttribute('data-target');
          const duration = 2000;
          const start = performance.now();
          
          const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
          
          const updateCounter = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutQuart(progress);
            const current = Math.floor(easedProgress * target);
            
            entry.target.textContent = current;
            
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              entry.target.textContent = target;
            }
          };
          
          requestAnimationFrame(updateCounter);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
    
    // Enhanced scroll animations with stagger
    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay');
          if (delay) {
            entry.target.style.transitionDelay = delay + 's';
          }
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('[data-animation]').forEach(el => animationObserver.observe(el));

    // Mouse move effect
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Parallax effect for hero
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      counterObserver.disconnect();
      animationObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const accordionItems = [
    {
      title: '1. Underwriting Distressed Projects',
      content: {
        p: 'We begin by identifying potential in stalled or incomplete assets. Our due diligence process includes:',
        list: [
          'Legal vetting of property documents',
          'Financial viability and risk assessment',
          'Structural and regulatory evaluations'
        ]
      }
    },
    {
      title: '2. Strategic Redevelopment & Project Management',
      content: {
        p: 'Once we take over, our in-house team handles:',
        list: [
          'Architectural redesign and structural engineering',
          'Regulatory approvals and compliance',
          'Contractor coordination and timeline management'
        ]
      }
    },
    {
      title: '3. On-Site Construction Execution',
      content: {
        p: 'Unlike companies that rely solely on third parties, we stay hands-on:',
        list: [
          'Daily project supervision',
          'Quality checks at every stage',
          'Cost and time optimization'
        ]
      }
    },
    {
      title: '4. Marketing & Sales',
      content: {
        p: 'After redevelopment, we take charge of:',
        list: [
          'Branding and positioning the asset',
          'Transparent pricing strategies',
          'End-to-end sales assistance to buyers and investors'
        ]
      }
    }
  ];

  const teamMembers = [
    {
      name: 'Devendra Rao',
      role: 'Executive Director',
      image: '/images/devendra.jpeg',
      linkedin: 'https://www.linkedin.com/in/devendra-rao-b736317/',
      instagram: '#'
    },
    {
      name: 'Anish Raghawa',
      role: 'Executive Director',
      image: '/images/team/sarah-taylor.jpg',
      linkedin: '#',
      instagram: '#'
    },
    {
      name: 'S.K Khanna',
      role: 'Business Advisor',
      image: '/images/team/trent-blake.jpg',
      linkedin: '#',
      instagram: '#'
    },
    {
      name: 'Neha Rao',
      role: 'Research Specialist',
      image: '/images/team/jos-butler.jpg',
      linkedin: '#',
      instagram: '#'
    }
  ];

  return (
    <main className="about-main-premium">
      {/* Cursor Glow Effect */}
      <div 
        className="cursor-glow-about" 
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      ></div>

      {/* Floating Decorative Elements */}
      <div className="floating-decorations">
        <div className="decoration-circle circle-1"></div>
        <div className="decoration-circle circle-2"></div>
        <div className="decoration-circle circle-3"></div>
      </div>

      {/* Premium Hero Section */}
      <section className={`about-hero about-hero-premium ${isHeroVisible ? 'hero-visible' : ''}`} ref={heroRef}>
        <div className="about-hero-overlay about-hero-overlay-premium"></div>
        
        {/* Animated Particles */}
        <div className="hero-particles-about">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="particle-about" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}></div>
          ))}
        </div>

        <div className="hero-content-about">
          <div className="hero-badge-about">
            <span className="badge-icon-about">✦</span>
            <span className="badge-text-about">Our Story</span>
          </div>
          <h1 className="hero-title-about">
            <span className="title-line-about">About</span>
            <span className="title-line-about title-highlight-about">PSY Maison Works</span>
          </h1>
          <p className="hero-subtitle-about">Creating Value Where Others See Challenges</p>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator-about">
          <div className="scroll-mouse-about">
            <div className="scroll-wheel-about"></div>
          </div>
        </div>
      </section>

      <section className="about-content about-content-premium">
        <div className="container">
          {/* Premium Introduction Section */}
          <div className="intro-grid intro-grid-premium">
            <div className="intro-text" data-animation="fade-in-up">
              <div className="pill-heading pill-premium-about">
                <span className="pill-icon">◆</span>
                <span>Our Vision</span>
              </div>
              <h2 className="section-heading-premium-about">
                Unlocking Hidden Potential in 
                <span className="heading-highlight-about"> Indian Real Estate</span>
              </h2>
              <p className="intro-paragraph">
                At PSY Maison Works, we don't just see land and buildings — we see untapped potential. 
                Where others see obstacles, we see opportunities to create lasting value. 
                Specializing in unlocking the latent worth of stuck, stalled, and underutilized real 
                estate assets across India, we step in as underwriters, project managers, and 
                transformation leaders to turn dormant developments into thriving, income-generating assets.
              </p>
              <p className="intro-paragraph">
                Founded in 2025 and headquartered in Gurugram, Haryana, PSY Maison Works brings 
                together a multi-disciplinary team of highly skilled professionals with proven 
                expertise in legal frameworks, financial modeling, construction management, and 
                strategic marketing.
              </p>
            </div>
            
            <div className="intro-image intro-image-premium" data-animation="fade-in-up" data-delay="0.2">
              <div className="image-wrapper-about">
                <img src="/images/projectimg1.jpeg" alt="Modern architecture" />
                <div className="image-overlay-about"></div>
                <div className="image-frame-about"></div>
                <div className="image-shine-effect"></div>
              </div>
            </div>
          </div>

          {/* Premium Mission Statement */}
          <div className="mission-statement mission-statement-premium" data-animation="fade-in-up">
            <div className="mission-icon-wrapper">
              <i className="fas fa-bullseye"></i>
              <div className="icon-glow-mission"></div>
            </div>
            <h2 className="mission-title">Our Mission</h2>
            <blockquote className="mission-quote">
              "To revive India's underutilized and distressed real estate spaces into vibrant, 
              functional developments by providing strategic, ethical, and efficient redevelopment solutions."
            </blockquote>
            <div className="mission-decoration"></div>
          </div>

          {/* Premium Approach Section */}
          <div className="approach-section approach-section-premium">
            <div className="section-header-center-about" data-animation="fade-in-up">
              <div className="pill-heading pill-premium-about">
                <span className="pill-icon">◆</span>
                <span>Our Approach</span>
              </div>
              <h2 className="section-heading-premium-about">
                How We <span className="heading-highlight-about">Create Value</span>
              </h2>
            </div>

            <div className="approach-cards approach-cards-premium">
              <div className="card card-premium" data-animation="fade-in-up" data-delay="0.1">
                <div className="card-icon-wrapper">
                  <i className="fas fa-magnifying-glass-chart"></i>
                  <div className="card-icon-glow"></div>
                </div>
                <h3>Deep Due Diligence</h3>
                <p>We begin with rigorous legal, financial, and structural assessments to identify true potential and mitigate risk from day one.</p>
                <div className="card-hover-line"></div>
              </div>
              
              <div className="card card-premium" data-animation="fade-in-up" data-delay="0.2">
                <div className="card-icon-wrapper">
                  <i className="fas fa-people-roof"></i>
                  <div className="card-icon-glow"></div>
                </div>
                <h3>On-Site Leadership</h3>
                <p>Our culture thrives on real-time, on-site decision-making, ensuring quality control and collaborative problem-solving.</p>
                <div className="card-hover-line"></div>
              </div>
              
              <div className="card card-premium" data-animation="fade-in-up" data-delay="0.3">
                <div className="card-icon-wrapper">
                  <i className="fas fa-handshake"></i>
                  <div className="card-icon-glow"></div>
                </div>
                <h3>Restoring Trust</h3>
                <p>We don't just build structures; we restore trust with homebuyers and investors through transparency and reliability.</p>
                <div className="card-hover-line"></div>
              </div>
            </div>
          </div>

          {/* Premium Accordion Section */}
          <div className="what-we-do what-we-do-premium" data-animation="fade-in-up">
            <div className="section-header-center-about">
              <div className="pill-heading pill-premium-about">
                <span className="pill-icon">◆</span>
                <span>Our Process</span>
              </div>
              <h2 className="section-heading-premium-about">
                What We <span className="heading-highlight-about">Do</span>
              </h2>
            </div>

            <div className="accordion accordion-premium">
              {accordionItems.map((item, index) => (
                <div key={index} className={`accordion-item accordion-item-premium ${activeAccordion === index ? 'active' : ''}`}>
                  <button 
                    className={`accordion-header accordion-header-premium ${activeAccordion === index ? 'active' : ''}`}
                    onClick={() => toggleAccordion(index)}
                  >
                    <div className="accordion-header-content">
                      <span className="accordion-number">0{index + 1}</span>
                      <span className="accordion-title">{item.title}</span>
                    </div>
                    <i className="fas fa-chevron-down accordion-icon"></i>
                  </button>
                  <div 
                    className="accordion-content accordion-content-premium"
                    style={{
                      maxHeight: activeAccordion === index ? '500px' : '0',
                      padding: activeAccordion === index ? '30px' : '0 30px'
                    }}
                  >
                    <p className="accordion-description">{item.content.p}</p>
                    <ul className="accordion-list">
                      {item.content.list.map((listItem, idx) => (
                        <li key={idx}>
                          <i className="fas fa-check-circle"></i>
                          <span>{listItem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Team Section */}
          <div className="team-section team-section-premium" data-animation="fade-in-up">
            <div className="section-header-center-about">
              <div className="pill-heading pill-premium-about">
                <span className="pill-icon">👥</span>
                <span>Experts Behind The Company</span>
              </div>
              <h2 className="section-heading-premium-about">
                The <span className="heading-highlight-about">Dream Team</span>
              </h2>
              <p className="section-subtitle-about">
                Meet the visionaries driving innovation in real estate transformation
              </p>
            </div>

            <div className="team-grid team-grid-premium">
              {teamMembers.map((member, index) => (
                <div 
                  key={index} 
                  className="team-member-card team-member-card-premium"
                  data-animation="fade-in-up"
                  data-delay={`${index * 0.1}`}
                >
                  <div className="team-card-inner">
                    <div className="profile-pic-wrapper">
                      <img src={member.image} alt={member.name} className="profile-pic" />
                      <div className="profile-overlay">
                        <div className="social-icons social-icons-premium">
                          <a href={member.linkedin} className="social-link linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <i className="fab fa-linkedin-in"></i>
                          </a>
                          <a href={member.instagram} className="social-link instagram" aria-label="Instagram">
                            <i className="fab fa-instagram"></i>
                          </a>
                        </div>
                      </div>
                      <div className="profile-glow"></div>
                    </div>
                    
                    <div className="team-card-content">
                      <h3 className="team-member-name">{member.name}</h3>
                      <p className="job-title job-title-premium">{member.role}</p>
                    </div>
                    
                    <div className="team-card-decoration"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;