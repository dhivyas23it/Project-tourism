import "./Bookings.css";

function Bookings() {
  return (
    <div className="bookings-page">
      <h1>Your Bookings 📋</h1>

      <div className="booking-card">
        <h3>Goa Beach Escape</h3>
        <p>Date: 15 Aug 2025</p>
        <p>People: 2</p>
        <span>Status: Confirmed ✅</span>
      </div>

      <div className="booking-card">
        <h3>Kerala Backwaters</h3>
        <p>Date: 2 Sep 2025</p>
        <p>People: 4</p>
        <span>Status: Pending ⏳</span>
      </div>
    </div>
  );
}

export default Bookings;
