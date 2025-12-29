import { Link } from "react-router-dom";
import "../pages/Explore.css";


function ExploreNavbar() {
  return (
    <nav className="explore-navbar">
      <div className="explore-logo">EliteVoyage</div>

      <ul className="explore-links">
        {/* <Link to="/login">Login</Link>
        <Link to="/register">Register</Link> */}
        <Link to="/search">Search</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/hotel-booking">Hotel Booking</Link>
        <Link to="/booking-history">Booking History</Link>
        <Link to="/visa">Visa</Link>

        {/* <button
          className="nav-btn"
          onClick={() => navigate("/booking-history")}
        >
          My Bookings
        </button> */}
      </ul>
    </nav>
  );
}

export default ExploreNavbar;
