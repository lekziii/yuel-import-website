import React from 'react';

const Returns = () => {
  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Returns & Exchanges</h1>
          <p>Our hassle-free return policy</p>
        </div>

        <div className="returns-content">
          <div className="policy-section">
            <h2>Return Policy</h2>
            <div className="policy-highlights">
              <div className="highlight-card">
                <h3>30-Day Returns</h3>
                <p>You have 30 days from delivery to return most items</p>
              </div>
              <div className="highlight-card">
                <h3>Free Returns</h3>
                <p>Free returns within Australia for unworn items</p>
              </div>
              <div className="highlight-card">
                <h3>Full Refund</h3>
                <p>Receive a full refund to your original payment method</p>
              </div>
            </div>
          </div>

          <div className="returns-section">
            <h2>How to Return an Item</h2>
            <div className="return-steps">
              <div className="return-step">
                <div className="step-icon">1</div>
                <div className="step-content">
                  <h4>Contact Support</h4>
                  <p>Email returns@yuelimport.com with your order number and reason for return</p>
                </div>
              </div>
              <div className="return-step">
                <div className="step-icon">2</div>
                <div className="step-content">
                  <h4>Print Label</h4>
                  <p>We'll email you a prepaid return shipping label (Australia only)</p>
                </div>
              </div>
              <div className="return-step">
                <div className="step-icon">3</div>
                <div className="step-content">
                  <h4>Pack & Ship</h4>
                  <p>Pack the item securely with original tags and ship using our label</p>
                </div>
              </div>
              <div className="return-step">
                <div className="step-icon">4</div>
                <div className="step-content">
                  <h4>Receive Refund</h4>
                  <p>We process your refund within 5 business days of receiving the return</p>
                </div>
              </div>
            </div>
          </div>

          <div className="conditions-section">
            <h2>Return Conditions</h2>
            <div className="conditions-grid">
              <div className="condition-card">
                <h4>✅ Eligible for Return</h4>
                <ul>
                  <li>Items in original condition with tags attached</li>
                  <li>Unworn, unwashed clothing</li>
                  <li>Faulty or damaged items</li>
                  <li>Wrong item received</li>
                </ul>
              </div>
              <div className="condition-card">
                <h4>❌ Not Eligible for Return</h4>
                <ul>
                  <li>Personalized or custom items</li>
                  <li>Food products (unless faulty)</li>
                  <li>Items without original packaging</li>
                  <li>Worn or used clothing</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="exchange-section">
            <h2>Exchanges</h2>
            <p>
              We're happy to exchange items for a different size or color if available. 
              Contact our support team within 30 days of delivery to arrange an exchange.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;