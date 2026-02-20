import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import '../styles/BlogSinglePageStyle.css';

const BlogSingle = () => {
  const { id } = useParams();
  const post = blogPosts[id];
  const [readingProgress, setReadingProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const contentRef = useRef(null);

  useEffect(() => {
    // Entrance animation
    setTimeout(() => setIsVisible(true), 100);

    if (post) {
      document.title = `${post.title} - PSY Maison Works`;
      
      // Reading progress bar
      const handleScroll = () => {
        if (contentRef.current) {
          const windowHeight = window.innerHeight;
          const documentHeight = contentRef.current.offsetHeight;
          const scrollTop = window.scrollY;
          const scrollPercent = (scrollTop / (documentHeight + windowHeight - windowHeight)) * 100;
          setReadingProgress(Math.min(scrollPercent, 100));
        }
      };

      // Mouse move effect
      const handleMouseMove = (e) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      };

      // Animation for content elements
      const elementsToAnimate = document.querySelectorAll('.post-content > *');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      elementsToAnimate.forEach(element => {
        observer.observe(element);
      });

      window.addEventListener('scroll', handleScroll);
      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('mousemove', handleMouseMove);
        elementsToAnimate.forEach(element => {
          observer.unobserve(element);
        });
      };
    }
  }, [post]);

  if (!post) {
    return (
      <main className="blog-single-main">
        <div className="not-found-container">
          <div className="not-found-icon">
            <i className="fas fa-file-circle-question"></i>
          </div>
          <h1>Post Not Found</h1>
          <p>The article you are looking for does not exist or has been moved.</p>
          <Link to="/blog" className="back-to-blog-btn">
            <i className="fas fa-arrow-left"></i>
            <span>Back to Blog</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={`blog-single-main ${isVisible ? 'visible' : ''}`}>
      {/* Cursor Glow */}
      <div 
        className="cursor-glow-blog"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      ></div>

      {/* Reading Progress Bar */}
      <div className="reading-progress-bar">
        <div 
          className="reading-progress-fill"
          style={{ width: `${readingProgress}%` }}
        ></div>
      </div>

      {/* Floating Shapes */}
      <div className="floating-shapes-blog">
        <div className="shape-blog shape-1"></div>
        <div className="shape-blog shape-2"></div>
      </div>

      <article className="blog-post-article" ref={contentRef}>
        <div className="container-blog">
          {/* Back Button */}
          <Link to="/blog" className="back-link">
            <i className="fas fa-arrow-left"></i>
            <span>Back to Blog</span>
          </Link>

          {/* Post Header */}
          <header className="post-header-premium">
            <div className="post-category-badge">
              <i className="fas fa-bookmark"></i>
              <span>Real Estate Insights</span>
            </div>
            
            <h1 className="post-title-premium">{post.title}</h1>
            
            <div className="post-meta-premium">
              <div className="meta-item">
                <i className="fas fa-calendar-alt"></i>
                <span>{post.date}</span>
              </div>
              <div className="meta-item">
                <i className="fas fa-clock"></i>
                <span>5 min read</span>
              </div>
              <div className="meta-item">
                <i className="fas fa-user"></i>
                <span>PSY Team</span>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="share-buttons">
              <span className="share-label">Share:</span>
              <button className="share-btn facebook" aria-label="Share on Facebook">
                <i className="fab fa-facebook-f"></i>
              </button>
              <button className="share-btn twitter" aria-label="Share on Twitter">
                <i className="fab fa-twitter"></i>
              </button>
              <button className="share-btn linkedin" aria-label="Share on LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </button>
              <button className="share-btn whatsapp" aria-label="Share on WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </button>
            </div>
          </header>

          {/* Post Content */}
          <div 
            className="post-content post-content-premium"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Post Footer */}
          <footer className="post-footer-premium">
            <div className="tags-section">
              <span className="tags-label">Tags:</span>
              <div className="tags-list">
                <span className="tag">Real Estate</span>
                <span className="tag">Investment</span>
                <span className="tag">Property</span>
              </div>
            </div>

            <div className="navigation-buttons">
              <Link to="/blog" className="nav-btn prev-btn">
                <i className="fas fa-chevron-left"></i>
                <span>Previous Post</span>
              </Link>
              <Link to="/blog" className="nav-btn next-btn">
                <span>Next Post</span>
                <i className="fas fa-chevron-right"></i>
              </Link>
            </div>
          </footer>
        </div>
      </article>
    </main>
  );
};

export default BlogSingle;