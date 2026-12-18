
import React from 'react'
import './Contact.css'

function Contact() {
  return (
    <section className="contact-section">

      <div className="contact-info">
        <h1>Contact Us</h1>
        <p>We would love to hear from you!</p>

        <div className="contact-details">
          <h3>Our Address</h3>
          <p>Hyderabad, Telangana, India</p>

          <h3>Phone Number</h3>
          <p>+91 98765 43210</p>

          <h3>Email Address</h3>
          <p>sweetcravings@gmail.com</p>

          <h3>Opening Hours</h3>
          <p>Monday - Sunday: 9 AM - 9 PM</p>
        </div>
      </div>

      <div className="contact-map">
        <iframe
          src="https://www.google.com/maps?q=Hyderabad,Telangana,India&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          loading="lazy"
          title="Sweet Cravings Bakery location"
          allowFullScreen
        ></iframe>
      </div>

    </section>
  )
}

export default Contact
