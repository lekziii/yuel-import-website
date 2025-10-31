import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5002/api/products');
        setProducts(data);
      } catch (error) {
        // Premium Australian products data
        setProducts([
          { 
            _id: '1', 
            name: 'Australian Merino Wool Blanket', 
            price: 189.99, 
            description: 'Luxurious 100% Australian merino wool blanket, handcrafted for ultimate comfort and warmth.',
            image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop',
            category: 'Home & Living',
            rating: 4.9,
            featured: true
          },
          { 
            _id: '2', 
            name: 'Artisan Timber Serving Board', 
            price: 129.99, 
            description: 'Handcrafted from premium Australian timber with unique natural grain patterns.',
            image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop',
            category: 'Home & Kitchen',
            rating: 4.8,
            featured: true
          },
          { 
            _id: '3', 
            name: 'Leather Bushman Hat', 
            price: 149.99, 
            description: 'Authentic Australian leather bushman hat with wide brim for superior sun protection.',
            image: 'https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=500&h=400&fit=crop',
            category: 'Fashion & Accessories',
            rating: 4.7
          },
          { 
            _id: '4', 
            name: 'Australian Opal Necklace', 
            price: 299.99, 
            description: 'Exquisite Australian opal set in sterling silver, showcasing unique color patterns.',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=400&fit=crop',
            category: 'Jewelry',
            rating: 5.0,
            featured: true
          },
          { 
            _id: '5', 
            name: 'Macadamia Nut Gift Box', 
            price: 49.99, 
            description: 'Premium Australian macadamia nuts in elegant gift packaging, perfect for gourmet lovers.',
            image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500&h=400&fit=crop',
            category: 'Food & Gourmet',
            rating: 4.6
          },
          { 
            _id: '6', 
            name: 'Aboriginal Art Boomerang', 
            price: 79.99, 
            description: 'Hand-painted traditional boomerang featuring authentic Aboriginal artwork.',
            image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=500&h=400&fit=crop',
            category: 'Art & Decor',
            rating: 4.8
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
      <div style={{ 
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid rgba(255,255,255,0.3)',
            borderTop: '4px solid white',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h3>Loading Premium Collection</h3>
          <p>Discovering the finest Australian products...</p>
        </div>
      </div>
    );
  }

  const featuredProducts = products.filter(p => p.featured);
  const otherProducts = products.filter(p => !p.featured);

  return (
    <div>
      {/* Premium Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1a365d 0%, #2A4D6E 50%, #3A6B8E 100%)',
        color: 'white',
        padding: '120px 2rem 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          <h1 style={{ 
            fontSize: '3.5rem',
            fontWeight: '800',
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #D4AF37, #F7EF8A)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Yuel Import
          </h1>
          <p style={{
            fontSize: '1.4rem',
            opacity: 0.9,
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Premium Australian Goods • Authentic Craftsmanship • Worldwide Delivery
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button style={{
              background: 'linear-gradient(135deg, #D4AF37, #F7EF8A)',
              color: '#1a365d',
              border: 'none',
              padding: '15px 35px',
              borderRadius: '30px',
              fontWeight: '700',
              fontSize: '1.1rem',
              cursor: 'pointer',
              boxShadow: '0 8px 25px rgba(212, 175, 55, 0.4)',
              transition: 'all 0.3s ease'
            }}>
              Shop Collection
            </button>
            <button style={{
              background: 'transparent',
              color: 'white',
              border: '2px solid #D4AF37',
              padding: '15px 35px',
              borderRadius: '30px',
              fontWeight: '700',
              fontSize: '1.1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section style={{ padding: '80px 2rem', background: '#f8f9fa' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span style={{
                background: 'linear-gradient(135deg, #D4AF37, #F7EF8A)',
                color: '#1a365d',
                padding: '8px 20px',
                borderRadius: '20px',
                fontWeight: '700',
                fontSize: '0.9rem',
                letterSpacing: '1px'
              }}>
                FEATURED COLLECTION
              </span>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                color: '#1a365d',
                margin: '1rem 0 1.5rem'
              }}>
                Premium Selection
              </h2>
              <p style={{
                color: '#666',
                fontSize: '1.1rem',
                maxWidth: '600px',
                margin: '0 auto',
                lineHeight: '1.6'
              }}>
                Handpicked Australian products showcasing exceptional quality and craftsmanship
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '2rem',
              marginBottom: '4rem'
            }}>
              {featuredProducts.map(product => (
                <div key={product._id} style={{
                  background: 'white',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(0,0,0,0.05)'
                }}>
                  <div style={{ position: 'relative' }}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '250px',
                        objectFit: 'cover'
                      }}
                    />
                    {product.featured && (
                      <div style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'linear-gradient(135deg, #D4AF37, #F7EF8A)',
                        color: '#1a365d',
                        padding: '6px 15px',
                        borderRadius: '15px',
                        fontSize: '0.8rem',
                        fontWeight: '700'
                      }}>
                        Featured
                      </div>
                    )}
                  </div>
                  
                  <div style={{ padding: '2rem' }}>
                    <div style={{
                      color: '#D4AF37',
                      fontSize: '0.9rem',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '0.5rem'
                    }}>
                      {product.category}
                    </div>
                    
                    <h3 style={{
                      fontSize: '1.4rem',
                      fontWeight: '700',
                      color: '#1a365d',
                      marginBottom: '1rem',
                      lineHeight: '1.3'
                    }}>
                      {product.name}
                    </h3>
                    
                    <p style={{
                      color: '#666',
                      lineHeight: '1.6',
                      marginBottom: '1.5rem'
                    }}>
                      {product.description}
                    </p>
                    
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1.5rem'
                    }}>
                      <div style={{
                        color: '#D4AF37',
                        fontWeight: '600'
                      }}>
                        {'★'.repeat(Math.floor(product.rating))}
                        {'☆'.repeat(5 - Math.floor(product.rating))}
                        <span style={{ color: '#666', marginLeft: '5px' }}>
                          ({product.rating})
                        </span>
                      </div>
                      <div style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        color: '#1a365d'
                      }}>
                        ${product.price}
                      </div>
                    </div>
                    
                    <button style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #1a365d, #2A4D6E)',
                      color: 'white',
                      border: 'none',
                      padding: '15px',
                      borderRadius: '12px',
                      fontWeight: '700',
                      fontSize: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 15px rgba(26, 54, 93, 0.3)'
                    }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Products Grid */}
      <section style={{ padding: '80px 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#1a365d',
              marginBottom: '1rem'
            }}>
              Complete Collection
            </h2>
            <p style={{
              color: '#666',
              fontSize: '1.1rem',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Explore our full range of premium Australian products
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {otherProducts.map(product => (
              <div key={product._id} style={{
                background: 'white',
                borderRadius: '15px',
                overflow: 'hidden',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(0,0,0,0.05)'
              }}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover'
                  }}
                />
                
                <div style={{ padding: '1.5rem' }}>
                  <div style={{
                    color: '#D4AF37',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    marginBottom: '0.5rem'
                  }}>
                    {product.category}
                  </div>
                  
                  <h4 style={{
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    color: '#1a365d',
                    marginBottom: '0.5rem'
                  }}>
                    {product.name}
                  </h4>
                  
                  <p style={{
                    color: '#666',
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    marginBottom: '1rem'
                  }}>
                    {product.description}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      color: '#1a365d'
                    }}>
                      ${product.price}
                    </div>
                    <button style={{
                      background: 'linear-gradient(135deg, #1a365d, #2A4D6E)',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      cursor: 'pointer'
                    }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;