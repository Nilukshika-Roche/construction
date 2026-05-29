import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo" style={{ marginBottom: '20px' }}>
            <div className="logo-icon">GW</div>
            <div className="logo-text">
              GOLDENWINGS LANKA
              <span>(PVT) LTD.</span>
            </div>
          </Link>
          <p>
            Building Tomorrow, Together. We are a registered (Pvt) Ltd. construction 
            and civil engineering firm in Sri Lanka dedicated to visual integrity, 
            premium engineering standards, and robust project execution.
          </p>
        </div>

        <div>
          <h4 className="footer-links-title">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home Base</Link></li>
            <li><Link to="/#services">Our Services</Link></li>
            <li><Link to="/#contact">Inquiry Desk</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-links-title">Service Sectors</h4>
          <ul className="footer-links">
            <li><Link to="/services/drawing-design-services">Design & Architectural</Link></li>
            <li><Link to="/services/building-construction">Building Construction</Link></li>
            <li><Link to="/services/specialized-construction">Steel Fabrication</Link></li>
            <li><Link to="/services/mep-services">MEP Engineering</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Goldenwings Lanka (Pvt) Ltd. All Rights Reserved. 
          Developed with ultimate aesthetic fidelity.
        </p>
      </div>
    </footer>
  );
}
