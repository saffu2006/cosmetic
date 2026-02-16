import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

function FAQ() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqData = [
    {
      question: "What types of cosmetic products do you offer?",
      answer: "We offer a wide range of cosmetic products including perfumes, face moisturizers, hair wax for men, and lipsticks, nail polish, and eyeliners for women. All our products are high-quality and affordable."
    },
    {
      question: "How do I create an account?",
      answer: "Click on 'Login' in the navigation bar, then select 'Sign Up'. Fill in your email, username, and password. Your account will be created instantly and saved securely."
    },
    {
      question: "How does the shopping cart work?",
      answer: "Browse any product page, select your desired quantity using the +/- buttons, then click 'ADD TO CART'. You can view your cart by clicking the cart icon in the navigation bar. Your cart items are saved automatically."
    },
    {
      question: "Are the product prices in Indian Rupees?",
      answer: "Yes, all our product prices are displayed in Indian Rupees (₹). We offer competitive pricing on all cosmetic products with ranges from ₹149 to ₹7,600."
    },
    {
      question: "Can I modify quantities in my cart?",
      answer: "Absolutely! In your cart page, you can increase or decrease quantities using the +/- buttons, remove individual items, or clear your entire cart. All changes are saved automatically."
    },
    {
      question: "What are the password requirements?",
      answer: "Passwords must be at least 4 characters long. You can use any combination of letters, numbers, and symbols. We keep it simple for your convenience."
    },
    {
      question: "What are the username requirements?",
      answer: "Usernames must be 4-20 characters long and contain at least one letter. You can use letters, numbers, and underscores, but not numbers only."
    },
    {
      question: "Is my data saved when I close the browser?",
      answer: "Yes! Your account information, login status, and cart items are all saved locally and will be restored when you return to our website."
    },
    {
      question: "Which brands do you carry?",
      answer: "We carry premium brands including Chanel, Dior, Versace for perfumes; Nivea, L'Oreal, Neutrogena for moisturizers; MAC, Maybelline, Lakme for lipsticks; and many more quality brands."
    },
    {
      question: "How do I contact customer support?",
      answer: "You can reach us at mohamedsafwaan40@gmail.com or call us at 9940342407. We're here to help with any questions about our products or website."
    }
  ];

  return (
    <div className="faq-page">
      <Navbar />
      <Header />
      
      <div className="faq-hero">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <div className="faq-subtitle">Find answers to common questions about our cosmetic store</div>
        <div className="title-decoration"></div>
      </div>

      <div className="faq-content">
        <div className="faq-container">
          {faqData.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className={`faq-question ${openFAQ === index ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openFAQ === index ? '−' : '+'}</span>
              </button>
              {openFAQ === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="back-section">
          <Link to="/">
            <button className="back-home-btn">← Back to Home</button>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default FAQ;