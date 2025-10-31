import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ContactSupport = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    orderNumber: '',
    issueType: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Support ticket created! We will respond within 24 hours.');
    setFormData({ name: '', email: '', orderNumber: '', issueType: '', message: '' });
  };

  const commonIssues = [
    {
      title: "Order Issues",
      description: "Problems with your order, tracking, or delivery",
      link: "/shipping"
    },
    {
      title: "Returns & Refunds", 
      description: "Need to return an item or check refund status",
      link: "/returns"
    },
    {
      title: "Product Questions",
      description: "Questions about product details, sizing, or materials",
      link: "/size-guide"
    },
    {
      title: "Account & Payment",
      description: "Issues with your account, login, or payment",
      link: "/faq"
    }
  ];

  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Contact Support</h1>
          <p>We're here to help with any questions or issues</p>
        </div>

        <div className="support-content">
          {/* Quick Help Section */}
          <div className="quick-help-section">
            <h2>Quick Help</h2>
            <p>You might find answers faster in these sections:</p>
            <div className="help-cards">
              {commonIssues.map((issue, index) => (
                <Link key={index} to={issue.link} className="help-card">
                  <h4>{issue.title}</h4>
                  <p>{issue.description}</p>
                  <span className="card-arrow">→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Support Form */}
          <div className="support-form-section">
            <h2>Submit a Support Ticket</h2>
            <form onSubmit={handleSubmit} className="support-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Order Number (if applicable)</label>
                <input
                  type="text"
                  name="orderNumber"
                  value={formData.orderNumber}
                  onChange={handleChange}
                  placeholder="YUEL-XXXXXX"
                />
              </div>

              <div className="form-group">
                <label>Issue Type *</label>
                <select 
                  name="issueType" 
                  value={formData.issueType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select issue type</option>
                  <option value="order">Order Issue</option>
                  <option value="shipping">Shipping Problem</option>
                  <option value="return">Return/Refund</option>
                  <option value="product">Product Question</option>
                  <option value="account">Account Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Please describe your issue in detail..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-primary">Submit Support Ticket</button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="support-info">
            <h3>Other Ways to Reach Us</h3>
            <div className="contact-methods">
              <div className="contact-method">
                <h4>📧 Email Support</h4>
                <p>support@yuelimport.com</p>
                <small>Response within 24 hours</small>
              </div>
              <div className="contact-method">
                <h4>📞 Phone Support</h4>
                <p>+61 2 1234 5678</p>
                <small>Mon-Fri, 9AM-6PM AEST</small>
              </div>
              <div className="contact-method">
                <h4>💬 Live Chat</h4>
                <p>Available during business hours</p>
                <small>Look for the chat icon in the corner</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSupport;