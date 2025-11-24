import React from 'react';
import './liquid-glass-hero.css';

const LiquidGlassHero = () => {
  return (
    <>
      {/* Animated Background Layer */}
      <div className="bg-layer">
        <div className="light-streak light-streak-1"></div>
        <div className="light-streak light-streak-2"></div>
        <div className="light-streak light-streak-3"></div>
        <div className="light-streak light-streak-4"></div>
      </div>

      {/* Hero Container */}
      <section className="hero-container">
        {/* Main Glass Card */}
        <div className="glass-card">
          <span className="badge">Introducing Liquid Glass Design</span>

          <h1>Design Beyond Boundaries</h1>

          <p className="subtitle">
            Experience the future of interface design with fluid glass morphism,
            dynamic lighting, and a seamless blend of depth and clarity.
          </p>

          <div className="button-group">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>

        {/* Floating Accent Cards */}
        <div className="floating-chip chip-1">
          <span className="chip-icon">⚡</span>
          <span className="chip-text">Lightning Fast</span>
        </div>

        <div className="floating-chip chip-2">
          <span className="chip-icon">🎨</span>
          <span className="chip-text">Pixel Perfect</span>
        </div>

        <div className="floating-chip chip-3">
          <span className="chip-icon">✨</span>
          <span className="chip-text">GPU Optimized</span>
        </div>
      </section>
    </>
  );
};

export default LiquidGlassHero;