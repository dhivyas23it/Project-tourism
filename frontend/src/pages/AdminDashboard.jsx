import { useNavigate } from "react-router-dom";
import { FaClipboardList, FaHotel, FaSuitcase, FaMapMarkedAlt } from "react-icons/fa";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-page">
      <h1 className="admin-title">Admin Dashboard</h1>
      <p className="admin-subtitle">
        Manage all bookings, hotels, packages and itineraries from one place
      </p>

      <div className="admin-grid">
        {/* MANAGE BOOKINGS */}
        <div
          className="admin-card"
          onClick={() => navigate("/admin/bookings")}
          role="button"
        >
          <FaClipboardList className="admin-icon" />
          <h3>Manage Bookings</h3>
          <p>View, approve or cancel customer bookings</p>
        </div>

        {/* MANAGE HOTELS */}
        <div
          className="admin-card"
          onClick={() => navigate("/admin/hotels")}
          role="button"
        >
          <FaHotel className="admin-icon" />
          <h3>Manage Hotels</h3>
          <p>Add, update and remove hotel listings</p>
        </div>

        {/* MANAGE PACKAGES */}
        <div
          className="admin-card"
          onClick={() => navigate("/admin/packages")}
          role="button"
        >
          <FaSuitcase className="admin-icon" />
          <h3>Manage Travel Packages</h3>
          <p>Create and edit travel packages</p>
        </div>

        {/* MANAGE ITINERARIES */}
        <div
          className="admin-card"
          onClick={() => navigate("/admin/itineraries")}
          role="button"
        >
          <FaMapMarkedAlt className="admin-icon" />
          <h3>Manage Itineraries</h3>
          <p>Customize travel plans and routes</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
