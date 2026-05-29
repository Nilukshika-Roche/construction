import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="navbar">
        <Link to="/" className="logo">
          <div className="logo-icon">GW</div>
          <div className="logo-text">
            GOLDENWINGS LANKA
            <span>(PVT) LTD.</span>
          </div>
        </Link>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/#services">Our Services</Link></li>
          <li><Link to="/#contact">Contact Us</Link></li>
        </ul>

        <div className="nav-cta">
          <Link to="/#contact" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
            Get Quote
          </Link>
        </div>
      </nav>
    </header>
  );
}
