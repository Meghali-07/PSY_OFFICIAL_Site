import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import '../styles/blogStyle.css';
import './Blog.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('most-recent');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Entrance animation
    setTimeout(() => setIsVisible(true), 100);

    // Convert blogPosts object to array and sort by date
    const postsArray = Object.values(blogPosts);
    const sortedPosts = postsArray.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortBy === 'most-recent' ? dateB - dateA : dateA - dateB;
    });
    
    // Filter by search term
    const filteredPosts = sortedPosts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.cardDescription.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    setPosts(filteredPosts);
  }, [searchTerm, sortBy]);

  useEffect(() => {
    // Scroll animations - separate effect to run after posts are set
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.05, rootMargin: '50px' });

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      document.querySelectorAll('[data-animation]').forEach(el => {
        observer.observe(el);
        // Trigger immediate check for elements already in viewport
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('visible');
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [posts]);

  const featuredPost = posts.find(post => post.featured);
  const recentPosts = posts.filter(post => !post.featured).slice(0, 3);

  return (
    <main className={`blog-main-content blog-main-premium ${isVisible ? 'page-visible' : ''}`}>
      <div className="container">
        {/* Premium Header */}
        <div className="blog-header-premium" data-animation="fade-in-up">
          <div className="pill-heading pill-premium-blog">
            <span className="pill-icon">📝</span>
            <span>Insights & Updates</span>
          </div>
          <h1 className="blog-title blog-title-premium">
            Our <span className="title-highlight-blog">Blog</span>
          </h1>
          <p className="blog-subtitle">Expert insights on real estate transformation</p>
        </div>

        {/* Top Section */}
        <section className="blog-top-section blog-top-premium" data-animation="fade-in-up" data-delay="0.2">
          {/* Featured Post */}
          {featuredPost && (
            <div className="featured-post-card featured-post-premium">
              <img
                src={featuredPost.cardImage}
                alt={featuredPost.title}
                className="featured-post-image"
              />
              <div className="featured-post-overlay featured-overlay-premium">
                <div className="featured-badge">
                  <i className="fas fa-star"></i>
                  <span>Featured</span>
                </div>
                <div className="featured-post-content">
                  <span className="featured-category">{featuredPost.category}</span>
                  <h2>
                    <Link to={`/blog/${featuredPost.id}`}>
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <div className="post-meta post-meta-premium">
                    <span><i className="fas fa-calendar-alt"></i> {featuredPost.date}</span>
                  </div>
                  <p>{featuredPost.cardDescription}</p>
                  <Link to={`/blog/${featuredPost.id}`} className="read-more-link">
                    Read Article <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Recent Posts List */}
          <div className="recent-posts-list recent-posts-premium">
            <h3 className="recent-title">Recent Articles</h3>
            {recentPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="recent-post-item recent-post-premium"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="recent-post-image">
                  <img src={post.cardImage} alt={post.title} />
                  <div className="image-overlay-blog"></div>
                </div>
                <div className="recent-post-content">
                  <span className="recent-category">{post.category}</span>
                  <h4>{post.title}</h4>
                  <div className="post-meta-small post-meta-small-premium">
                    <span><i className="fas fa-calendar-alt"></i> {post.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Filter Section */}
        <section className="blog-filter-section blog-filter-premium" data-animation="fade-in-up" data-delay="0.3">
          <form className="search-form search-form-premium" onSubmit={(e) => e.preventDefault()}>
            <div className="search-input-wrapper">
              <i className="fas fa-search search-icon"></i>
              <input  
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button type="submit" className="search-btn-premium">
              <span>Search</span>
              <i className="fas fa-arrow-right"></i>
            </button>
          </form>
          <div className="filter-dropdown filter-dropdown-premium">
            <i className="fas fa-filter filter-icon"></i>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="most-recent">Most recent</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </section>

        {/* Blog Grid - Show ALL posts */}
        <section className="blog-grid-section blog-grid-premium">
          {posts.length > 0 ? (
            posts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="blog-card blog-card-premium"
                data-animation="fade-in-up"
                data-delay={`${0.4 + (index % 6) * 0.1}`}
              >
                <div className="blog-card-image-wrapper">
                  <img
                    src={post.cardImage}
                    alt={post.title}
                    className="blog-card-image"
                  />
                  <div className="card-image-overlay"></div>
                  <span className="card-category-badge">{post.category}</span>
                </div>
                <div className="blog-card-content blog-card-content-premium">
                  <h3>{post.title}</h3>
                  <div className="post-meta post-meta-premium">
                    <span><i className="fas fa-calendar-alt"></i> {post.date}</span>
                  </div>
                  <p>{post.cardDescription}</p>
                  <div className="read-more-footer">
                    <span className="read-more-text">Read More</span>
                    <i className="fas fa-arrow-right read-more-arrow"></i>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="no-results">
              <i className="fas fa-search"></i>
              <p>No articles found matching your search.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Blog;