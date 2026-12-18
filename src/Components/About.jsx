import React from 'react'
import './About.css'

function About() {
  return (
    <div>
      <section className="about-bakery">

        <div className="about-image">
          <img
            src="https://c.files.bbci.co.uk/736a/live/b7aea030-45b4-11f0-a32b-edd3a7eb5f9e.jpg"
            alt="Fresh bakery items"
          />
        </div>

        <div className="about-content">
          <h1>About Our Bakery</h1>

          <p>
            At Sweet Cravings Bakery, we believe every
            celebration deserves something <br/>sweet.
            We prepare fresh and delicious bakery items<br/>
            with quality ingredients and lots of love.
          </p>
        </div>

      </section>
    </div>
  )
}

export default About