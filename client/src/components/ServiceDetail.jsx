import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { servicesData } from '../data/servicesData';

export default function ServiceDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = servicesData.find((s) => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="service-detail-not-found">
        <h2>Service not found.</h2>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  // Related services (all except current)
  const related = servicesData.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="service-detail-page">
      {/* Hero Banner */}
      <div
        className="service-detail-hero"
        style={{ backgroundImage: `url(${service.image})` }}
      >
        <div className="service-detail-hero-overlay">
          <div className="service-detail-hero-inner">
            <button className="service-back-btn" onClick={() => navigate(-1)}>
              &#8592; Back
            </button>
            <div className="service-detail-tag">Our Services</div>
            <h1 className="service-detail-title">{service.title}</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="service-detail-body">
        <div className="service-detail-content">
          {/* Description */}
          <div className="service-detail-description-block">
            <h2 className="service-detail-section-heading">Overview</h2>
            <p className="service-detail-description">{service.description}</p>
          </div>

          {/* What We Offer */}
          <div className="service-detail-items-block">
            <h2 className="service-detail-section-heading">What We Offer</h2>
            <ul className="service-detail-list">
              {service.items.map((item, i) => (
                <li key={i} className="service-detail-list-item">
                  <div className="service-detail-item-dot" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="service-detail-cta">
            <p>Ready to get started? Talk to our team today.</p>
            <Link to="/#contact" className="btn btn-primary">
              Get In Touch
            </Link>
          </div>
        </div>

        {/* Related Services Sidebar */}
        <aside className="service-detail-related">
          <h3 className="service-detail-related-title">Other Services</h3>
          <div className="service-detail-related-list">
            {related.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.slug}`}
                className="service-related-card"
              >
                <img src={rel.image} alt={rel.title} className="service-related-img" />
                <div className="service-related-info">
                  <span>{rel.title}</span>
                  <span className="service-related-arrow">&#8594;</span>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
