import React from 'react';

const About = () => {
  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>About Yuel Import</h1>
          <p>Our story of bringing Australian excellence to the world</p>
        </div>

        <div className="about-content">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              Yuel Import was founded in 2024 with a simple yet powerful mission: to showcase 
              the finest Australian products to the world. We believe that Australian craftsmanship, 
              quality, and innovation deserve a global stage, and we're committed to making that happen.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Starting from a small warehouse in Sydney, we began by working directly with local 
              artisans and producers. Today, we partner with over 50 Australian businesses, 
              helping them reach customers in 25+ countries while maintaining the authenticity 
              and quality that makes Australian products special.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>50+</h3>
              <p>Australian Partners</p>
            </div>
            <div className="stat-card">
              <h3>25+</h3>
              <p>Countries Served</p>
            </div>
            <div className="stat-card">
              <h3>1000+</h3>
              <p>Products</p>
            </div>
            <div className="stat-card">
              <h3>98%</h3>
              <p>Customer Satisfaction</p>
            </div>
          </div>

          <div className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h4>Quality First</h4>
                <p>Every product is carefully selected to meet our high standards of quality and authenticity.</p>
              </div>
              <div className="value-card">
                <h4>Sustainable Sourcing</h4>
                <p>We prioritize environmentally responsible practices and support sustainable production methods.</p>
              </div>
              <div className="value-card">
                <h4>Authenticity</h4>
                <p>Genuine Australian products with transparent sourcing and real stories behind each item.</p>
              </div>
              <div className="value-card">
                <h4>Customer Focus</h4>
                <p>Exceptional service and support for every customer, every time.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;