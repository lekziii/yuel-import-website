import React, { useState } from 'react';

const Products = () => {
  const [filter, setFilter] = useState('all');
  
  const allProducts = [
    {
      id: 1,
      name: "Australian Merino Wool Blanket",
      price: 189.99,
      category: "home",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop",
      rating: 4.9,
      description: "Luxurious 100% Australian merino wool blanket, handcrafted for ultimate comfort and warmth."
    },
    {
      id: 2,
      name: "Artisan Timber Serving Board",
      price: 129.99,
      category: "home",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
      rating: 4.8,
      description: "Handcrafted from premium Australian timber with unique natural grain patterns."
    },
    {
      id: 3,
      name: "Australian Opal Necklace",
      price: 299.99,
      category: "jewelry",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=400&fit=crop",
      rating: 5.0,
      description: "Exquisite Australian opal set in sterling silver, showcasing unique color patterns."
    },
    {
      id: 4,
      name: "Leather Bushman Hat",
      price: 149.99,
      category: "fashion",
      image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=400&h=300&fit=crop",
      rating: 4.7,
      description: "Authentic Australian leather bushman hat with wide brim for superior sun protection."
    },
    {
      id: 5,
      name: "Macadamia Nut Gift Box",
      price: 49.99,
      category: "food",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop",
      rating: 4.6,
      description: "Premium Australian macadamia nuts in elegant gift packaging, perfect for gourmet lovers."
    },
    {
      id: 6,
      name: "Aboriginal Art Boomerang",
      price: 79.99,
      category: "art",
      image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=400&h=300&fit=crop",
      rating: 4.8,
      description: "Hand-painted traditional boomerang featuring authentic Aboriginal artwork."
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'home', name: 'Home & Living' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'jewelry', name: 'Jewelry' },
    { id: 'food', name: 'Food & Gourmet' },
    { id: 'art', name: 'Art & Decor' }
  ];

  const filteredProducts = filter === 'all' 
    ? allProducts 
    : allProducts.filter(product => product.category === filter);

  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Our Products</h1>
          <p>Discover our complete collection of premium Australian goods</p>
        </div>

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${filter === category.id ? 'active' : ''}`}
              onClick={() => setFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <div className="product-category">{categories.find(c => c.id === product.category)?.name}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-rating">
                  {'★'.repeat(Math.floor(product.rating))}
                  {'☆'.repeat(5 - Math.floor(product.rating))}
                  <span>({product.rating})</span>
                </div>
                <div className="product-footer">
                  <div className="product-price">${product.price}</div>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;