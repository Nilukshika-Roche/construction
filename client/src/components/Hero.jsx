import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    title: 'Luxury Home Construction',
    tag: 'Residential'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80',
    title: 'Structural Steel Fabrication',
    tag: 'Industrial'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    title: 'Modern Architecture & Design',
    tag: 'Commercial'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-subtitle">Engineering Excellence</div>
          <h1 className="hero-title">
            BUILDING
            <span>TOMORROW,</span>
            TOGETHER.
          </h1>
          <p className="hero-description">
            Your Trusted Partner in Construction & Engineering Excellence. 
            From initial design concepts and planning approvals to structural 
            steel fabrication and complete commercial constructions.
          </p>
          <div className="hero-actions">
            <Link to="/#services" className="btn btn-primary">Explore Services</Link>
            <Link to="/#contact" className="btn btn-secondary">Get In Touch</Link>
          </div>
        </div>

        <div className="hero-badge-container">
          <div className="hero-slider-card">
            <div className="hero-slides-wrapper">
              {slides.map((slide, index) => (
                <div 
                  key={slide.id} 
                  className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                >
                  <img src={slide.image} alt={slide.title} className="hero-slide-image" />
                  <div className="hero-slide-overlay">
                    <span className="hero-slide-tag">{slide.tag}</span>
                    <h4 className="hero-slide-title">{slide.title}</h4>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation buttons */}
            <button className="slider-control prev" onClick={prevSlide} aria-label="Previous Slide">
              &#10094;
            </button>
            <button className="slider-control next" onClick={nextSlide} aria-label="Next Slide">
              &#10095;
            </button>

            {/* Pagination Indicators */}
            <div className="slider-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
