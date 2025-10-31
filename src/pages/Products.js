import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'Home & Living', name: 'Home & Living' },
    { id: 'Fashion', name: 'Fashion' },
    { id: 'Jewelry', name: 'Jewelry' },
    { id: 'Food & Gourmet', name: 'Food & Gourmet' },
    { id: 'Art & Decor', name: 'Art & Decor' }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();
        
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        } else {
          // Fallback data
          setProducts([
            {
              _id: '1',
              name: "Australian Merino Wool Blanket",
              price: 189.99,
              category: "Home & Living",
              images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop"],
              rating: 4.9,
              description: "Luxurious 100% Australian merino wool blanket, handcrafted for ultimate comfort and warmth.",
              countInStock: 10
            },
            {
              _id: '2',
              name: "Artisan Timber Serving Board",
              price: 129.99,
              category: "Home & Living",
              images: ["https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop"],
              rating: 4.8,
              description: "Handcrafted from premium Australian timber with unique natural grain patterns.",
              countInStock: 15
            },
            {
              _id: '3',
              name: "Australian Opal Necklace",
              price: 299.99,
              category: "Jewelry",
              images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=400&fit=crop"],
              rating: 5.0,
              description: "Exquisite Australian opal set in sterling silver, showcasing unique color patterns.",
              countInStock: 5
            },
            {
              _id: '4',
              name: "Leather Bushman Hat",
              price: 149.99,
              category: "Fashion",
              images: ["https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=400&h=300&fit=crop"],
              rating: 4.7,
              description: "Authentic Australian leather bushman hat with wide brim for superior sun protection.",
              countInStock: 8
            },
            {
              _id: '5',
              name: "Macadamia Nut Gift Box",
              price: 49.99,
              category: "Food & Gourmet",
              images: ["https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop"],
              rating: 4.6,
              description: "Premium Australian macadamia nuts in elegant gift packaging, perfect for gourmet lovers.",
              countInStock: 20
            },
            {
              _id: '6',
              name: "Aboriginal Art Boomerang",
              price: 79.99,
              category: "Art & Decor",
              images: ["https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=400&h=300&fit=crop"],
              rating: 4.8,
              description: "Hand-painted traditional boomerang featuring authentic Aboriginal artwork.",
              countInStock: 12
            }
          ]);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        // Use fallback data on error
        setProducts([
          {
            _id: '1',
            name: "Australian Merino Wool Blanket",
            price: 189.99,
            category: "Home & Living",
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop",
            rating: 4.9,
            description: "Luxurious 100% Australian merino wool blanket, handcrafted for ultimate comfort and warmth.",
            countInStock: 10
          },
          // ... include other fallback products
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">
          <div>Loading products...</div>
        </div>
      </div>
    );
  }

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
            <div key={product._id} className="product-card">
              <div className="product-image">
                <img src={product.images?.[0] || product.image} alt={product.name} />
              </div>
              <div className="product-info">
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

        {filteredProducts.length === 0 && (
          <div className="text-center">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;