import React from 'react';

const Shipping = () => {
  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Shipping Information</h1>
          <p>Everything you need to know about our shipping process</p>
        </div>

        <div className="shipping-content">
          <div className="shipping-section">
            <h2>Shipping Methods & Times</h2>
            <div className="shipping-methods">
              <div className="method-card">
                <h3>Standard Shipping</h3>
                <p><strong>Delivery Time:</strong> 7-14 business days</p>
                <p><strong>Cost:</strong> $9.95 or FREE on orders over $150</p>
                <p>Tracked shipping with signature on delivery</p>
              </div>
              <div className="method-card">
                <h3>Express Shipping</h3>
                <p><strong>Delivery Time:</strong> 3-5 business days</p>
                <p><strong>Cost:</strong> $19.95</p>
                <p>Priority handling with full tracking</p>
              </div>
              <div className="method-card">
                <h3>International Shipping</h3>
                <p><strong>Delivery Time:</strong> 10-21 business days</p>
                <p><strong>Cost:</strong> Calculated at checkout</p>
                <p>Available to 25+ countries worldwide</p>
              </div>
            </div>
          </div>

          <div className="shipping-section">
            <h2>Shipping Destinations</h2>
            <p>We currently ship to the following countries:</p>
            <div className="countries-grid">
              {['Australia', 'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 
                'Japan', 'South Korea', 'Singapore', 'New Zealand', 'United Arab Emirates'].map(country => (
                <span key={country} className="country-tag">{country}</span>
              ))}
            </div>
          </div>

          <div className="shipping-section">
            <h2>Order Processing</h2>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Order Placed</h4>
                  <p>Orders are processed within 24 hours during business days</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Processing</h4>
                  <p>We carefully pack your items with quality materials</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Shipping</h4>
                  <p>You'll receive tracking information via email</p>
                </div>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4>Delivery</h4>
                  <p>Your package arrives safely at your doorstep</p>
                </div>
              </div>
            </div>
          </div>

          <div className="shipping-section">
            <h2>Important Information</h2>
            <div className="info-cards">
              <div className="info-card">
                <h4>📦 Packaging</h4>
                <p>All items are carefully packaged with eco-friendly materials to ensure they arrive in perfect condition.</p>
              </div>
              <div className="info-card">
                <h4>📋 Customs & Duties</h4>
                <p>International customers are responsible for any customs fees or import duties in their country.</p>
              </div>
              <div className="info-card">
                <h4>🔍 Tracking</h4>
                <p>All orders include tracking information. You'll receive updates via email and SMS.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping;