import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function AboutUs() {
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'feedback'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedback(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!feedback.name || !feedback.email || !feedback.message) {
      alert('Please fill in all required fields!');
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(feedback.email)) {
      alert('Please enter a valid email address!');
      return;
    }

    try {
      // Try backend API first
      const response = await fetch('http://localhost:8000/api/feedback/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(feedback)
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Thanks for your feedback!');
      } else {
        alert(data.message || 'Failed to submit feedback');
      }
    } catch (error) {
      console.error('Feedback submission failed:', error);
      alert('Failed to submit feedback. Please try again.');
    }
    
    // Reset form
    setFeedback({
      name: '',
      email: '',
      subject: '',
      message: '',
      type: 'feedback'
    });
  };
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1 className="about-title">ABOUT US</h1>
        <div className="about-subtitle">Discover Our Story</div>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2 className="section-heading">Welcome to Our Cosmetic Store!</h2>
          <p className="about-text">
            We provide simple, high-quality, and affordable cosmetic products.<br />
            Our mission is to make beauty and skincare accessible and easy for everyone.
          </p>
        </div>

        <div className="about-section">
          <h3 className="section-heading">Why Choose Us?</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💎</div>
              <h4>Premium Quality</h4>
              <p>Affordable and high-quality products</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h4>Easy Shopping</h4>
              <p>Easy online shopping experience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h4>Fast Delivery</h4>
              <p>Fast delivery and great customer service</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h4>For Everyone</h4>
              <p>Products suitable for all skin types</p>
            </div>
          </div>
        </div>

        <div className="contact-section">
          <h3 className="section-heading">Contact Us</h3>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-label">Phone:</span>
              <span className="contact-value">9940342407</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <span className="contact-value">mohamedsafwaan40@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="feedback-section">
          <h3 className="section-heading">Send Us Your Feedback</h3>
          <div className="feedback-form-container">
            <form onSubmit={handleSubmit} className="feedback-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={feedback.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={feedback.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Type</label>
                  <select
                    name="type"
                    value={feedback.type}
                    onChange={handleInputChange}
                  >
                    <option value="feedback">General Feedback</option>
                    <option value="complaint">Complaint</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="compliment">Compliment</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={feedback.subject}
                    onChange={handleInputChange}
                    placeholder="Brief subject (optional)"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Message *</label>
                <textarea
                  name="message"
                  value={feedback.message}
                  onChange={handleInputChange}
                  placeholder="Please share your feedback, suggestions, or concerns..."
                  rows="5"
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-feedback-btn">
                Send {feedback.type === 'complaint' ? 'Complaint' : 'Feedback'}
              </button>
            </form>
            
            <div className="feedback-info">
              <p><strong>📧 Email:</strong> mohamedsafwaan40@gmail.com</p>
              <p><strong>📱 Phone:</strong> 9940342407</p>
              <p><em>We typically respond within 24 hours</em></p>
            </div>
          </div>
        </div>

        <div className="back-button-container">
          <Link to="/">
            <button className="back-button">← Back to Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
