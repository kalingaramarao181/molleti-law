import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-wrapper">
      <div className="hero-content">
        <h1>
          Trusted Legal Expertise <br />
          <span>in Criminal & Civil Law</span>
        </h1>

        <p className="hero-subtext">
          Advocate Molleti Venkata Ramana · MBA, LLB, LLM (Criminal)
          <br />
          Advocate Molleti Meghana · B.Sc., LLB
        </p>

        <div className="hero-buttons">
          <button className="btn-gold">Book Consultation</button>
          <button className="btn-dark">Call Now</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
