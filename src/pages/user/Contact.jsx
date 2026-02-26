import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../../styles/userPages.css';

export default function Contact() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill all fields');
      return;
    }

    const newQuery = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      userId: user?.id || null
    };

    const queries = JSON.parse(localStorage.getItem('easycart_queries') || '[]');
    queries.push(newQuery);
    localStorage.setItem('easycart_queries', JSON.stringify(queries));

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="user-page">
      <h1>Contact Us</h1>
      
      <div className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          
          <div className="info-items">
            <div className="info-item">
              <h3>📧 Email</h3>
              <p>support@easycart.com</p>
            </div>
            <div className="info-item">
              <h3>📞 Phone</h3>
              <p>1-800-EASYCART</p>
            </div>
            <div className="info-item">
              <h3>📍 Address</h3>
              <p>123 Commerce Street, Tech City, TC 12345</p>
            </div>
            <div className="info-item">
              <h3>⏰ Hours</h3>
              <p>Mon - Fri: 9:00 AM - 6:00 PM<br />Sat - Sun: 10:00 AM - 4:00 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form-section">
          {submitted && (
            <div className="success-message">
              ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Please tell us about your inquiry..."
                rows="6"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
