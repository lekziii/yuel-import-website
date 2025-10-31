import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();
        
        if (data.products && data.products.length > 0) {
          setFeaturedProducts(data.products.slice(0, 3));
        } else {
          // Fallback data
          setFeaturedProducts([
            {
              _id: '1',
              name: "Merino Wool Blanket",
              price: 189.99,
              category: "Home & Living",
              images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop"],
              description: "Luxurious 100% Australian merino wool blanket, handcrafted for ultimate comfort and warmth.",
              rating: 4.9,
              countInStock: 10
            },
            {
              _id: '2',
              name: "Timber Serving Board",
              price: 129.99,
              category: "Home & Kitchen",
              images: ["https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop"],
              description: "Handcrafted from premium Australian timber with unique natural grain patterns.",
              rating: 4.8,
              countInStock: 15
            },
            {
              _id: '3',
              name: "Opal Jewelry Set",
              price: 299.99,
              category: "Jewelry",
              images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop"],
              description: "Exquisite Australian opal set in sterling silver, showcasing unique color patterns.",
              rating: 5.0,
              countInStock: 5
            }
          ]);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        // Use fallback data on error
        setFeaturedProducts([
          {
            _id: '1',
            name: "Merino Wool Blanket",
            price: 189.99,
            category: "Home & Living",
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop",
            description: "Luxurious 100% Australian merino wool blanket, handcrafted for ultimate comfort and warmth.",
            rating: 4.9,
            countInStock: 10
          },
          {
            _id: '2',
            name: "Timber Serving Board",
            price: 129.99,
            category: "Home & Kitchen",
            image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
            description: "Handcrafted from premium Australian timber with unique natural grain patterns.",
            rating: 4.8,
            countInStock: 15
          },
          {
            _id: '3',
            name: "Opal Jewelry Set",
            price: 299.99,
            category: "Jewelry",
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop",
            description: "Exquisite Australian opal set in sterling silver, showcasing unique color patterns.",
            rating: 5.0,
            countInStock: 5
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">
          <div>Loading premium collection...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Earthy Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Australian Luxury
          </h1>
          <p className="hero-subtitle">
            Discover authentic Australian craftsmanship and premium products delivered worldwide. 
            Experience the finest quality from the land down under.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">Shop Collection</Link>
            <Link to="/about" className="btn-secondary">Our Story</Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Featured Collection</span>
            <h2 className="section-title">Premium Australian Selection</h2>
            <p className="section-description">
              Handpicked products showcasing exceptional craftsmanship and natural beauty from Australia's finest artisans.
            </p>
          </div>

          <div className="featured-grid">
            {featuredProducts.map(product => (
              <div key={product._id} className="featured-card">
                <div className="product-image">
                  <img 
                    src={product.images?.[0] || product.image} 
                    alt={product.name} 
                  />
                  <div className="featured-badge">Featured</div>
                </div>
                <div className="product-content">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-rating">
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.floor(product.rating))}
                    <span>({product.rating})</span>
                  </div>
                  <div className="product-footer">
                    <div className="product-price">${product.price}</div>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product, 1)}
                      disabled={product.countInStock === 0}
                    >
                      {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/products" className="btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <span className="section-badge">Our Story</span>
              <h2 className="section-title">Australian Excellence</h2>
              <p className="about-description">
                Since 2024, Yuel Import has been dedicated to bridging Australian craftsmanship with global markets. 
                We work directly with Australian artisans and producers to bring you authentic, high-quality products 
                that showcase the very best of Australian innovation and tradition.
              </p>
              <p className="about-description">
                Every product in our collection tells a story of Australian excellence - from the wool of our 
                merino sheep to the unique patterns of our opals and the rich flavors of our native foods.
              </p>
              <div className="stats-grid">
                <div className="stat">
                  <h3>50+</h3>
                  <p>Australian Partners</p>
                </div>
                <div className="stat">
                  <h3>25+</h3>
                  <p>Countries Served</p>
                </div>
                <div className="stat">
                  <h3>100%</h3>
                  <p>Quality Guarantee</p>
                </div>
              </div>
              <Link to="/about" className="btn-primary">Learn Our Story</Link>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span>🇦🇺</span>
                <p>Authentic Australian Craftsmanship</p>
                <p style={{fontSize: '0.9rem', opacity: 0.7, marginTop: '0.5rem'}}>Quality Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Values</span>
            <h2 className="section-title">Why Choose Yuel Import</h2>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>🌿</div>
              <h3 style={{marginBottom: '1rem', color: 'var(--text-dark)'}}>Sustainable Sourcing</h3>
              <p className="testimonial-text">
                We prioritize environmentally responsible practices and support sustainable production methods 
                that protect Australia's natural beauty for generations to come.
              </p>
            </div>
            <div className="testimonial-card">
              <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>⭐</div>
              <h3 style={{marginBottom: '1rem', color: 'var(--text-dark)'}}>Quality Guarantee</h3>
              <p className="testimonial-text">
                Every product is carefully selected to meet our high standards of quality and authenticity. 
                We stand behind every item in our collection.
              </p>
            </div>
            <div className="testimonial-card">
              <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>🤝</div>
              <h3 style={{marginBottom: '1rem', color: 'var(--text-dark)'}}>Direct Partnerships</h3>
              <p className="testimonial-text">
                We work directly with Australian artisans and producers, ensuring fair compensation and 
                supporting local communities across Australia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Testimonials</span>
            <h2 className="section-title">What Our Customers Say</h2>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">★★★★★</div>
              <p className="testimonial-text">
                "The wool blanket exceeded my expectations! Authentic Australian quality and fast shipping. 
                Will definitely be ordering more gifts from Yuel Import."
              </p>
              <div className="testimonial-author">
                <strong>Sarah Johnson</strong>
                <span>New York, USA</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">★★★★★</div>
              <p className="testimonial-text">
                "Outstanding customer service and beautiful products. The timber serving board is the centerpiece 
                of our dining table. Exceptional craftsmanship!"
              </p>
              <div className="testimonial-author">
                <strong>Michael Chen</strong>
                <span>Toronto, Canada</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">★★★★★</div>
              <p className="testimonial-text">
                "Finally found authentic Australian goods in Europe. The opal jewelry is stunning and arrived 
                perfectly packaged. Highly recommended!"
              </p>
              <div className="testimonial-author">
                <strong>Emma Wilson</strong>
                <span>London, UK</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="about-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Collections</span>
            <h2 className="section-title">Explore Our Categories</h2>
            <p className="section-description">
              Discover our carefully curated collections of premium Australian products
            </p>
          </div>

          <div className="products-grid">
            <div className="product-card">
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop" 
                  alt="Home & Living" 
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">Home & Living</h3>
                <p className="product-description">
                  Wool blankets, timber homewares, and artisan crafts for your home
                </p>
                <div className="product-footer">
                  <Link to="/products?category=home" className="add-to-cart-btn">
                    Browse Collection
                  </Link>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop" 
                  alt="Jewelry" 
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">Jewelry</h3>
                <p className="product-description">
                  Exquisite opal jewelry and sterling silver pieces
                </p>
                <div className="product-footer">
                  <Link to="/products?category=jewelry" className="add-to-cart-btn">
                    Browse Collection
                  </Link>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img 
                  src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop" 
                  alt="Food & Gourmet" 
                />
              </div>
              <div className="product-info">
                <h3 className="product-name">Food & Gourmet</h3>
                <p className="product-description">
                  Premium macadamia nuts, honey, and Australian delicacies
                </p>
                <div className="product-footer">
                  <Link to="/products?category=food" className="add-to-cart-btn">
                    Browse Collection
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Stay Connected</h3>
              <p>Join our newsletter for exclusive offers, new product launches, and Australian stories</p>
            </div>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                required
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;