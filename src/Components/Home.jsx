import React from 'react';
import './Home.css';
function Home() {
    return (
        <div className="bakery">
            <section className="hero">
                <div className="hero-content">
                    <h1>Sweet Moments Begin Here!</h1>
                    <h2>Welcome to Sweet Cravings Bakery</h2>
                    <p>
                        Freshly baked cakes, delicious cookies,
                        tasty cupcakes and yummy pastries.
                        Made with love, served with happiness!
                    </p>
                    <button>Explore Our Products</button>
                </div>
            </section>
        </div>
    );
}

export default Home;