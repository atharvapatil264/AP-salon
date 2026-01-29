import { useEffect, useState, useRef } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const progressRef = useRef();

  /* ================= SCROLL PROGRESS ================= */
  useEffect(() => {
    const onScroll = () => {
      const scroll =
        (window.scrollY /
          (document.body.scrollHeight - window.innerHeight)) *
        100;
      progressRef.current.style.width = scroll + "%";
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ================= DARK MODE ================= */
  useEffect(() => {
    document.body.className = dark ? "dark" : "";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  /* ================= INTERSECTION OBSERVER ================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(e => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.2 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  }, []);

  const services = [
    { title: "Hair Styling", type: "hair" },
    { title: "Hair Coloring", type: "hair" },
    { title: "Bridal Makeup", type: "makeup" },
    { title: "Party Makeup", type: "makeup" },
    { title: "Spa Therapy", type: "spa" },
    { title: "Massage", type: "spa" },
  ];

  return (
    <div className="home">

      {/* SCROLL PROGRESS */}
      <div className="scroll-progress" ref={progressRef}></div>

      {/* DARK MODE */}
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        {dark ? "☀ Light" : "🌙 Dark"}
      </button>

      {/* HERO VIDEO */}
      <section className="hero">
        <iframe
          src="https://www.youtube.com/embed/_GSc3uAm8rQ?autoplay=1&mute=1&loop=1&playlist=_GSc3uAm8rQ&controls=0&rel=0&modestbranding=1"
          allow="autoplay"
          title="Salon Video"
        ></iframe>
        <div className="overlay"></div>

        <div className="hero-content reveal">
          <h1>AP’s Salon</h1>
          <p>Luxury Beauty • Grooming • Wellness</p>
          <button onClick={() => navigate("/booking")}>Book Appointment</button>
        </div>
      </section>

      {/* SERVICES FILTER */}
      <section className="services reveal">
        <h2>Our Services</h2>

        <div className="filters">
          {["all", "hair", "makeup", "spa"].map(f => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="service-grid">
          {services
            .filter(s => filter === "all" || s.type === filter)
            .map((s, i) => (
              <div key={i} className="service-card">
                <h3>{s.title}</h3>
                <button onClick={() => setPricingOpen(true)}>
                  View Pricing
                </button>
              </div>
            ))}
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="faq reveal">
        <h2>FAQs</h2>
        <details>
          <summary>Do I need prior booking?</summary>
          <p>Yes, booking ensures personalized service.</p>
        </details>
        <details>
          <summary>Do you use premium products?</summary>
          <p>Only international & dermatologist-approved brands.</p>
        </details>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter reveal">
        <h2>Get Offers & Updates</h2>
        <form
          onSubmit={e => {
            e.preventDefault();
            alert("Subscribed Successfully!");
          }}
        >
          <input type="email" required placeholder="Enter email" />
          <button>Subscribe</button>
        </form>
      </section>

      {/* PRICING MODAL */}
      {pricingOpen && (
        <div className="modal">
          <div className="modal-box">
            <h2>Service Pricing</h2>
            <p>Starting from ₹999</p>
            <button onClick={() => setPricingOpen(false)}>Close</button>
          </div>
        </div>
      )}

      {/* FLOATING CTA */}
      <div className="floating">
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
        <button onClick={() => navigate("/booking")}>Book Now</button>
      </div>

      {/* TRUST BADGES */}
<section className="trust reveal">
  <h2>Trusted By Thousands</h2>
  <div className="trust-grid">
    <div>
      <h3>10+</h3>
      <p>Years Experience</p>
    </div>
    <div>
      <h3>5K+</h3>
      <p>Happy Clients</p>
    </div>
    <div>
      <h3>20+</h3>
      <p>Certified Experts</p>
    </div>
    <div>
      <h3>100%</h3>
      <p>Premium Products</p>
    </div>
  </div>
</section>


{/* TEAM */}
<section className="team reveal">
  <h2>Meet Our Experts</h2>
  <div className="team-grid">
    {["Senior Stylist", "Makeup Artist", "Spa Therapist"].map((role, i) => (
      <div key={i} className="team-card">
        <img src={`https://randomuser.me/api/portraits/women/${60 + i}.jpg`} />
        <h4>{role}</h4>
        <p>Certified Professional</p>
      </div>
    ))}
  </div>
</section>

{/* AVAILABILITY */}
<section className="availability reveal">
  <h2>Limited Slots Available Today</h2>
  <p>Book now to secure your preferred time</p>
  <button onClick={() => navigate("/booking")}>
    Check Availability
  </button>
</section>

{/* LOCATION */}
<section className="location reveal">
  <h2>Visit Our Salon</h2>
  <p>Premium space • Hygienic • Relaxing ambiance</p>
  <iframe
    src="https://maps.google.com/maps?q=salon&t=&z=13&ie=UTF8&iwloc=&output=embed"
    loading="lazy"
  ></iframe>
</section>

    </div>
  );
}