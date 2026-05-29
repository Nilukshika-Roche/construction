import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/servicesData';

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header text-center">
          <div className="section-subtitle">What We Offer</div>
          <h2 className="section-title">Our Services</h2>
        </div>

        <div className="services-grid">
          {servicesData.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="service-card"
            >
              <div className="service-image-container">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card-image"
                  loading="lazy"
                />
              </div>
              <div className="service-card-content">
                <h3>{service.title}</h3>
                <p className="service-preview">
                  {service.items.slice(0, 3).join(', ')}
                  {service.items.length > 3 ? '...' : ''}
                </p>
                <span className="service-link">
                  View Details &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
