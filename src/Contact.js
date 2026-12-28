
import React from "react";

function Contact() {
  return (
    <>
      <section className="contact-section" id="contact">

        <div className="contact-heading">
          <span>CONTACT US</span>
          <h2>Let's Connect With Us</h2>
          <p>We are here to help you with your financial enquiries.</p>
        </div>

        <div className="contact-container">

          <div className="contact-info">
            <h2>Get In Touch</h2>

            <p>
              Have questions about our chit plans?
              Contact us for more information and assistance.
            </p>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Phone Number</h3>
                <a href="tel:9626175311">9626175311</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">👤</div>
              <div>
                <h3>Contact Person</h3>
                <p>Karthick</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Location</h3>
                <p>Karur, Tamil Nadu</p>
              </div>
            </div>

            <div className="contact-buttons">
              <a href="tel:9626175311" className="contact-call">
                ☎ Call Now
              </a>

              <a
                href="https://wa.me/919626175311"
                target="_blank"
                rel="noreferrer"
                className="contact-whatsapp"
              >
                WhatsApp →
              </a>
            </div>
          </div>

          <div className="contact-form-box">
            <h2>Send Us a Message</h2>
            <p>We would love to hear from you.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const name = e.target.name.value;
                const phone = e.target.phone.value;
                const message = e.target.message.value;

                const whatsappMessage =
                  `Hello, I am ${name}. My phone number is ${phone}. Enquiry: ${message}`;

                window.open(
                  `https://wa.me/919626175311?text=${encodeURIComponent(whatsappMessage)}`,
                  "_blank"
                );
              }}
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
              ></textarea>

              <button type="submit">
                Send Message →
              </button>
            </form>
          </div>

        </div>
      </section>

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-brand">
            <h2>Karur <span>Kauveri</span> Chits</h2>
            <p>
              Your trusted financial partner.
              Building savings with trust and transparency.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#plans">Chit Plans</a>
            <a href="#enquiry">Enquiry</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Details</h3>
            <p>👤 Karthick</p>
            <p>📞 9626175311</p>
            <p>📍 Karur, Tamil Nadu</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Karur Kauveri Chits.
            All Rights Reserved.
          </p>
        </div>

      </footer>
    </>
  );
}

export default Contact;
