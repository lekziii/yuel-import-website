import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, USA",
      text: "The wool blanket exceeded my expectations! Authentic Australian quality and fast shipping.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "Toronto, Canada",
      text: "Outstanding customer service and beautiful products. Will definitely order again!",
      rating: 5
    },
    {
      id: 3,
      name: "Emma Wilson",
      location: "London, UK",
      text: "Finally found authentic Australian goods in Europe. The opal jewelry is stunning!",
      rating: 5
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">CUSTOMER REVIEWS</span>
          <h2 className="section-title">What Our Customers Say</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {'★'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;