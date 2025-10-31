import React, { useState } from 'react';

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('general');
  
  const faqData = {
    general: [
      {
        question: "What is Yuel Import?",
        answer: "Yuel Import is a premium Australian goods retailer that brings authentic Australian products to customers worldwide. We work directly with Australian artisans and producers to ensure quality and authenticity."
      },
      {
        question: "Where is Yuel Import based?",
        answer: "We are based in Sydney, Australia, but we ship to over 25 countries worldwide."
      },
      {
        question: "Do you have a physical store?",
        answer: "Currently, we operate exclusively online to serve customers globally. This allows us to offer competitive prices and reach customers everywhere."
      }
    ],
    shipping: [
      {
        question: "How long does shipping take?",
        answer: "Standard shipping within Australia takes 3-7 business days. International shipping takes 10-21 business days depending on the destination."
      },
      {
        question: "Do you offer free shipping?",
        answer: "Yes! We offer free standard shipping on all orders over $150 within Australia. International shipping costs are calculated at checkout."
      },
      {
        question: "Can I track my order?",
        answer: "Absolutely! All orders come with tracking information. You'll receive a tracking number via email once your order ships."
      }
    ],
    returns: [
      {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for most items in original condition. Food items and personalized products cannot be returned unless faulty."
      },
      {
        question: "How do I return an item?",
        answer: "Contact our support team at returns@yuelimport.com with your order number. We'll guide you through the return process and provide a shipping label if applicable."
      },
      {
        question: "When will I receive my refund?",
        answer: "Refunds are processed within 5 business days of us receiving your return. It may take additional time for the refund to appear in your account."
      }
    ],
    products: [
      {
        question: "Are your products authentic Australian?",
        answer: "Yes! All our products are sourced directly from Australian producers, artisans, and manufacturers. We verify the authenticity of every product we sell."
      },
      {
        question: "Do you offer wholesale pricing?",
        answer: "Yes, we offer wholesale pricing for businesses. Contact our wholesale team at wholesale@yuelimport.com for more information."
      },
      {
        question: "Can I request a custom product?",
        answer: "We work with many artisans who can create custom pieces. Contact us with your requirements and we'll see what we can arrange."
      }
    ]
  };

  const categories = [
    { id: 'general', name: 'General' },
    { id: 'shipping', name: 'Shipping' },
    { id: 'returns', name: 'Returns' },
    { id: 'products', name: 'Products' }
  ];

  const [openItems, setOpenItems] = useState({});

  const toggleItem = (category, index) => {
    setOpenItems(prev => ({
      ...prev,
      [`${category}-${index}`]: !prev[`${category}-${index}`]
    }));
  };

  return (
    <div className="page-container">
      <div className="container">
        <div className="page-header">
          <h1>Frequently Asked Questions</h1>
          <p>Find answers to common questions about our products and services</p>
        </div>

        <div className="faq-content">
          {/* Category Tabs */}
          <div className="faq-categories">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="faq-items">
            {faqData[activeCategory].map((item, index) => (
              <div key={index} className="faq-item">
                <button 
                  className="faq-question"
                  onClick={() => toggleItem(activeCategory, index)}
                >
                  {item.question}
                  <span className="faq-toggle">
                    {openItems[`${activeCategory}-${index}`] ? '−' : '+'}
                  </span>
                </button>
                {openItems[`${activeCategory}-${index}`] && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still Have Questions */}
          <div className="faq-contact">
            <h3>Still have questions?</h3>
            <p>Can't find the answer you're looking for? Please contact our support team.</p>
            <button className="btn-primary">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;