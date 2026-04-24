const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h2>Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            We are a family owned Mediterranean restaurant, focused on traditional 
            recipes served with a modern twist.
          </p>
          <button className="reserve-btn">Reserve a table</button>
        </div>
        <div className="hero-image-container">
          <img 
            src="https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=400&q=80" 
            alt="Chef holding food" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero