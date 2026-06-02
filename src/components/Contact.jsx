import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Branding',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      // Simulate API submit
      console.log('Form Submitted Successfully:', formData);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', projectType: 'Branding', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const socialLinks = [
    { 
      name: 'LinkedIn', 
      icon: (
        <svg size={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin" style={{ width: 20, height: 20 }}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ), 
      url: '#' 
    },
    { 
      name: 'Dribbble', 
      icon: (
        <svg size={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dribbble" style={{ width: 20, height: 20 }}>
          <circle cx="12" cy="12" r="10" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-7.37-1.11-13.84.77-16.48 6.34" />
        </svg>
      ), 
      url: '#' 
    },
    { 
      name: 'Instagram', 
      icon: (
        <svg size={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram" style={{ width: 20, height: 20 }}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ), 
      url: '#' 
    }
  ];


  return (
    <section id="contact" className="section bg-dim">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Let's Collaborate</span>
          <h2 className="section-title">Get in Touch</h2>
        </div>
        
        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-info-desc">
              Have a branding challenge, a web publication idea, or an interactive gallery project in mind? Drop me a line, and let's design something memorable.
            </p>
            
            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="contact-detail-label">Email</h4>
                  <a href="mailto:hello@mayathompson.design" className="contact-detail-value">
                    hello@mayathompson.design
                  </a>
                </div>
              </div>
              
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="contact-detail-label">Phone</h4>
                  <a href="tel:+15550192834" className="contact-detail-value">
                    +1 (555) 019-2834
                  </a>
                </div>
              </div>
              
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="contact-detail-label">Location</h4>
                  <span className="contact-detail-value">Brooklyn, New York</span>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  className="social-btn"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            {isSubmitted ? (
              <div className="contact-form success-message" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '350px' }}>
                <CheckCircle size={56} color="var(--accent-primary)" style={{ marginBottom: '1.5rem' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '320px', lineHeight: 1.5 }}>
                  Thank you for reaching out. Maya will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Liam Vance"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="e.g. liam@example.com"
                      className="form-input"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="projectType" className="form-label">Project Type</label>
                  <select
                    id="projectType"
                    name="projectType"
                    className="form-input"
                    value={formData.projectType}
                    onChange={handleChange}
                    style={{ background: 'var(--bg-primary)' }}
                  >
                    <option value="Branding">Branding & Identity</option>
                    <option value="UI/UX">UI/UX Design Systems</option>
                    <option value="Editorial">Digital Web Editorial</option>
                    <option value="Other">Other Creative Inquiry</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell me a bit about your project..."
                    className="form-input"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
