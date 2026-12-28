
import React from "react";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <span>ABOUT OUR COMPANY</span>
        <h2>Building Trust, Securing Futures</h2>
        <p>
          Your trusted partner for savings and financial growth.
        </p>
      </div>

      <div className="about-container">

        <div className="about-content">
          <span className="about-label">WHO WE ARE</span>

          <h2>
            Welcome to <span>Karur Kauveri Chits</span>
          </h2>

          <p>
            Karur Kauveri Chits is focused on providing reliable
            chit fund services built on trust, transparency and
            customer satisfaction.
          </p>

          <p>
            We believe that regular savings can help individuals
            and families work towards their financial goals.
            Our commitment is to provide a professional and
            customer-friendly experience.
          </p>

          <div className="about-highlights">
            <div>
              <span>✓</span>
              Trusted Service
            </div>

            <div>
              <span>✓</span>
              Customer Support
            </div>

            <div>
              <span>✓</span>
              Transparent Process
            </div>

            <div>
              <span>✓</span>
              Customer Satisfaction
            </div>
          </div>

          <a href="tel:9626175311" className="about-btn">
            Contact Us →
          </a>
        </div>

        <div className="about-cards">

          <div className="about-card mission-card">
            <div className="about-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To provide dependable chit fund services and
              encourage disciplined savings through
              customer-focused support.
            </p>
          </div>

          <div className="about-card vision-card">
            <div className="about-icon">👁️</div>
            <h3>Our Vision</h3>
            <p>
              To build long-lasting relationships with
              customers through trust, transparency
              and responsible service.
            </p>
          </div>

          <div className="about-card trust-card">
            <div className="about-icon">🤝</div>
            <h3>Why Choose Us?</h3>
            <p>
              We value every customer and aim to provide
              clear communication, reliable assistance
              and a professional experience.
            </p>
          </div>

          <div className="about-card transparency-card">
            <div className="about-icon">🛡️</div>
            <h3>Trust & Transparency</h3>
            <p>
              We believe in clear information, honest
              communication and responsible customer service.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
