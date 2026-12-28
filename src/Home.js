
import React from "react";
import karthickImage from "./images/karthick.jpeg";

function Home() {
  return (
    <div>

      <section className="hero" id="home">

        <div className="hero-content">

          <span className="welcome">WELCOME TO</span>

          <h1>
            Karur Kauveri <span>Chits</span>
          </h1>

          <h2>Your Trusted Financial Partner</h2>

          <p>
            Build your savings with confidence.
            We provide reliable chit fund services
            with transparency and trust.
          </p>

          <div className="hero-buttons">
            <a href="#plans" className="btn-primary">
              Explore Plans
            </a>

            <a href="tel:9626175311" className="btn-outline">
              Contact Us
            </a>
          </div>

        </div>

        <div className="hero-image">

          <img
  src={karthickImage}
  alt="Karthick"
  className="profile-image"
/>

          <div className="person-info">
            <h3>Karthick</h3>
            <p>Contact Person</p>
            <p>📞 9626175311</p>
          </div>

        </div>

      </section>

      <section className="about" id="about">
        <h2>About Karur Kauveri Chits</h2>
        <p>
          We aim to provide transparent and
          customer-friendly chit fund services.
          Your trust is our priority.
        </p>
      </section>

      <section className="plans" id="plans">
        <h2>Our Chit Plans</h2>

        <div className="plan-cards">

          <div className="plan-card">
            <h3>₹50,000</h3>
            <p>Chit Value</p>
          </div>

          <div className="plan-card">
            <h3>₹1,00,000</h3>
            <p>Chit Value</p>
          </div>

          <div className="plan-card">
            <h3>₹5,00,000</h3>
            <p>Chit Value</p>
          </div>

        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <h3>Karur Kauveri Chits</h3>
        <p>Contact Person: Karthick</p>
        <p>Phone: 9626175311</p>

        <a href="tel:9626175311">
          Call Now
        </a>
      </section>

    </div>
  );
}

export default Home;
