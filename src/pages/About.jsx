import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Owner Section */}
      <section className="owner-section fade-in">
        <div className="owner-image">
          <img
            src="/owner.jpg"
            alt="Salon Owner"
          />
        </div>

        <div className="owner-content">
          <h1>Meet the Founder</h1>
          <h3>Mr. Atharva Patil</h3>
          <p>
            With over 12 years of experience in the beauty industry, Atharva
            founded <strong>AP'salon</strong> with one vision — to create a
            space where elegance, confidence, and self-care meet.
          </p>
          <p>
            Her passion for beauty and dedication to quality has helped
            LuxeSalon become a trusted destination for premium salon services.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="story-section fade-in">
        <h2>Our Story</h2>
        <p>
          LuxeSalon was born from a love for artistry and wellness. What started
          as a small studio has grown into a luxury salon known for precision,
          creativity, and personalized care.
        </p>
        <p>
          We believe beauty is personal. That’s why every service we offer is
          tailored to enhance your natural confidence and style.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="why-us fade-in">
        <h2>Why Choose AP'salon</h2>
        <div className="why-cards">
          <div className="why-card">
            <h3>Expert Stylists</h3>
            <p>Highly trained professionals with years of industry experience.</p>
          </div>
          <div className="why-card">
            <h3>Premium Products</h3>
            <p>We use only top-quality, salon-grade beauty products.</p>
          </div>
          <div className="why-card">
            <h3>Luxury Experience</h3>
            <p>A calm, elegant environment designed for relaxation.</p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section fade-in">
        <h2>Our Values</h2>
        <div className="values">
          <div>
            <h4>✨ Quality</h4>
            <p>We never compromise on excellence.</p>
          </div>
          <div>
            <h4>🤍 Care</h4>
            <p>Your comfort and confidence come first.</p>
          </div>
          <div>
            <h4>🎯 Precision</h4>
            <p>Attention to detail in every service.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section fade-in">
        <h2>Our Creative Team</h2>
        <p>
          Our team of stylists, makeup artists, and therapists work together to
          bring out your best look — every single visit.
        </p>
      </section>

    </div>
  );
}

export default About;