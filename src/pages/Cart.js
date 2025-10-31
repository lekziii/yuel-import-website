import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { 
    cartItems, 
    itemsPrice, 
    shippingPrice, 
    taxPrice, 
    totalPrice, 
    updateQuantity, 
    removeFromCart,
    clearCart 
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="page-container">
        <div className="container">
          <div className="page-header">
            <h1>Shopping Cart</h1>
            <p>Your cart is empty</p>
          </div>
          <div className="text-center">
            <p className="mb-4">Add some products to your cart to see them here!</p>
            <Link to="/products" className="btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Shopping Cart</h1>
          <p>Review your items</p>
        </div>

        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item._id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <div className="cart-item-price">${item.price}</div>
                  <div className="cart-item-quantity">
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      disabled={item.quantity >= item.countInStock}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button 
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item._id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Items:</span>
              <span>${itemsPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>${shippingPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>${taxPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            
            <div className="cart-actions">
              <button className="btn-primary checkout-btn">
                Proceed to Checkout
              </button>
              <button 
                className="btn-secondary"
                onClick={clearCart}
                style={{ width: '100%', marginTop: '1rem' }}
              >
                Clear Cart
              </button>
              <Link 
                to="/products" 
                className="btn-secondary"
                style={{ 
                  width: '100%', 
                  marginTop: '1rem', 
                  display: 'block', 
                  textAlign: 'center',
                  textDecoration: 'none'
                }}
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;