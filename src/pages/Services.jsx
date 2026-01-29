import { useState } from "react";
import "./Services.css";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    { id: 1, title: "Hair Styling", category: "Hair", price: "$60", time: "45 min", desc: "Precision haircuts & styling." },
    { id: 2, title: "Hair Coloring", category: "Hair", price: "$120", time: "90 min", desc: "Balayage & global color." },
    { id: 3, title: "Makeup Artistry", category: "Makeup", price: "$80", time: "60 min", desc: "Party & bridal makeup." },
    { id: 4, title: "Spa Therapy", category: "Spa", price: "$90", time: "60 min", desc: "Relaxing body treatments." },
    { id: 5, title: "Skin Facial", category: "Skin", price: "$70", time: "50 min", desc: "Advanced skin care." },
    { id: 6, title: "Bridal Package", category: "Bridal", price: "$350", time: "4 hrs", desc: "Complete bridal solution." },
  ];

  const categories = ["All", "Hair", "Makeup", "Spa", "Skin", "Bridal"];

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter(s => s.category === activeCategory);

  return (
    <div className="services-page">

      {/* HERO VIDEO */}
      <section className="services-hero">
        <div className="video-overlay"></div>

        <iframe
          src="https://www.youtube.com/embed/sL3iCtFga3Q?autoplay=1&mute=1&loop=1&playlist=sL3iCtFga3Q&controls=0&rel=0&modestbranding=1"
          title="Salon Background Video"
          allow="autoplay"
        ></iframe>

        <div className="hero-content">
          <h1>AP'salon Salon Services</h1>
          <p>Premium beauty experiences tailored just for you</p>
        </div>
      </section>

      {/* FILTER */}
      <section className="service-filter">
        {categories.map(cat => (
          <button
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* SERVICES */}
      <section className="services-list">
        <div className="service-grid">
          {filteredServices.map(service => (
            <div className="service-card" key={service.id}>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>

              <div className="service-meta">
                <span>{service.time}</span>
                <strong>{service.price}</strong>
              </div>

              <div className="card-actions">
                <button onClick={() => setSelectedService(service)}>
                  View Details
                </button>
                <button
                  className="primary"
                  onClick={() => navigate("/booking")}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="trust-section">
        <div>⭐ 10+ Years Experience</div>
        <div>💄 15k+ Happy Clients</div>
        <div>🏆 Certified Stylists</div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <h2>Ready for a Transformation?</h2>
        <p>Book your appointment and experience true luxury.</p>
        <button onClick={() => navigate("/booking")}>Book Appointment</button>
      </section>

      {/* MODAL */}
      {selectedService && (
        <div className="modal-backdrop" onClick={() => setSelectedService(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{selectedService.title}</h2>
            <p>{selectedService.desc}</p>
            <p><strong>Duration:</strong> {selectedService.time}</p>
            <p><strong>Price:</strong> {selectedService.price}</p>

            <button onClick={() => navigate("/booking")}>
              Book This Service
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Services;