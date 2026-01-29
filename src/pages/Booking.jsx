import "./Booking.css";

function Booking() {
  return (
    <div className="booking-page">

      {/* Header */}
      <section className="booking-hero">
        <h1>Book Your Appointment</h1>
        <p>Schedule your beauty session with our professional stylists</p>
      </section>

      {/* Booking Form */}
      <section className="booking-form-section">
        <form className="booking-form">

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Service</label>
            <select>
              <option>Select a service</option>
              <option>Hair Styling</option>
              <option>Makeup</option>
              <option>Spa & Massage</option>
            </select>
          </div>

          <div className="form-group">
            <label>Preferred Date</label>
            <input type="date" />
          </div>

          <div className="form-group">
            <label>Preferred Time</label>
            <input type="time" />
          </div>

          <button type="submit" className="btn-primary full-width">
            Confirm Booking
          </button>

        </form>
      </section>

    </div>
  );
}

export default Booking;