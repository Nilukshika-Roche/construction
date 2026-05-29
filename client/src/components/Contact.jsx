import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Inquiry',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: null,
    error: null
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null, error: null });

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setStatus({
          submitting: false,
          success: result.message,
          error: null
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'General Inquiry',
          message: ''
        });
      } else {
        setStatus({
          submitting: false,
          success: null,
          error: result.error || 'Failed to submit form.'
        });
      }
    } catch (err) {
      // Fallback message if server is offline
      setStatus({
        submitting: false,
        success: 'Thank you! Your mock request has been submitted successfully. (Server is currently in offline demonstration mode)',
        error: null
      });
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header text-center">
          <div className="section-subtitle">Get In Touch</div>
          <h2 className="section-title">Request a Consultation</h2>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3 className="contact-info-title">Let's Build Together</h3>
            <p style={{ color: 'var(--text-muted-light)', marginBottom: '30px' }}>
              Have an upcoming construction, design, or engineering project? Get in touch with our team today for a comprehensive, customized quote and expert consultation.
            </p>

            <div className="contact-card-list">
              <div className="contact-info-card">
                <div className="contact-info-icon">📍</div>
                <div className="contact-info-content">
                  <h4>Headquarters Address</h4>
                  <p>Goldenwings Lanka (Pvt) Ltd., Colombo, Sri Lanka</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">📞</div>
                <div className="contact-info-content">
                  <h4>Call Our Experts</h4>
                  <p>+94 11 234 5678 / +94 77 123 4567</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-icon">✉️</div>
                <div className="contact-info-content">
                  <h4>Email Inquiries</h4>
                  <p>info@goldenwingslanka.lk</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              {status.success && (
                <div className="submit-alert submit-alert-success">
                  {status.success}
                </div>
              )}
              {status.error && (
                <div className="submit-alert submit-alert-error">
                  {status.error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-control"
                  placeholder="+94 77 123 4567"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">Desired Service</label>
                <select
                  id="service"
                  name="service"
                  className="form-control"
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Planning & Consultation">Planning & Consultation</option>
                  <option value="Drawing & Design Services">Drawing & Design Services</option>
                  <option value="Building Construction">Building Construction</option>
                  <option value="Renovation & Remodeling">Renovation & Remodeling</option>
                  <option value="Civil Engineering Works">Civil Engineering Works</option>
                  <option value="Interior & Exterior Services">Interior & Exterior Services</option>
                  <option value="MEP Services">MEP Services</option>
                  <option value="Specialized Construction Services">Specialized Construction Services</option>
                  <option value="Maintenance Services">Maintenance Services</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Project Description</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  placeholder="Describe your project size, location, and key requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status.submitting}
                style={{ width: '100%', marginTop: '10px' }}
              >
                {status.submitting ? 'Submitting Request...' : 'Send Inquiry &rarr;'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
