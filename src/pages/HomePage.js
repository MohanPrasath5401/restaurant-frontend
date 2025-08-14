import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css'; // We will create a new CSS file for specific homepage animations

const HomePage = () => {
  return (
    // We use the home-container class from your stylesheet
    <div className="home-container animation-fade-in">
      
      {/* --- Hero Section --- */}
      {/* This is the main welcoming area at the top of the page */}
      <section className="hero-section">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 animated-text">
          Welcome to Delizioso
        </h1>
        <p className="text-xl max-w-2xl mx-auto mb-10">
          Experience the finest flavors in town. A culinary journey awaits you.
        </p>
        
        {/* --- Call-to-Action Buttons --- */}
        <div className="flex justify-center space-x-4">
          <Link to="/menu" className="cta-button cta-button-primary">
            Explore Our Menu
          </Link>
          <Link to="/reservations" className="cta-button cta-button-secondary">
            Book a Table
          </Link>
        </div>
      </section>

      {/* --- Features Section --- */}
      {/* This section highlights key aspects of the restaurant */}
      <section className="features-section py-20 px-4">
        <div className="features-container text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Why You'll Love Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Feature 1: Exquisite Cuisine */}
            <div className="feature-card" style={{ animationDelay: '0.2s' }}>
              <div className="feature-icon">🍴</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Exquisite Cuisine</h3>
              <p className="text-gray-600">
                Our chefs craft every dish with passion, using only the freshest, locally-sourced ingredients.
              </p>
            </div>

            {/* Feature 2: Cozy Ambiance */}
            <div className="feature-card" style={{ animationDelay: '0.4s' }}>
              <div className="feature-icon">✨</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Cozy Ambiance</h3>
              <p className="text-gray-600">
                Whether it's a romantic dinner or a family gathering, our warm atmosphere makes every moment special.
              </p>
            </div>
            
            {/* Feature 3: Unmatched Service */}
            <div className="feature-card" style={{ animationDelay: '0.6s' }}>
              <div className="feature-icon">💖</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Unmatched Service</h3>
              <p className="text-gray-600">
                We are dedicated to providing you with an unforgettable dining experience from start to finish.
              </p>
            </div>

          </div>
        </div>
      </section>
      
    </div>
  );
};

export default HomePage;