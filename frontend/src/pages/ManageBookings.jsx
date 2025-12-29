import { useState } from "react";
import "./ManageBookings.css";

function ManageBookings() {
  const [bookings, setBookings] = useState([
    {
      id: 1,
      name: "Rohit Sharma",
      destination: "Goa",
      date: "2025-03-12",
      people: 2,
      status: "Pending",
    },
    {
      id: 2,
      name: "Ananya Patel",
      destination: "Kerala",
      date: "2025-04-05",
      people: 4,
      status: "Approved",
    },
    {
      id: 3,
      name: "Vikram Singh",
      destination: "Manali",
      date: "2025-02-20",
      people: 3,
      status: "Cancelled",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setBookings(
      bookings.map((b) =>
        b.id === id ? { ...b, status: newStatus } : b
      )
    );
  };

  return (
    <div className="manage-bookings-page">
      {/* HEADER */}
      <div className="bookings-header">
        <h1>Manage Bookings</h1>
        <p>View, approve or cancel customer bookings</p>
      </div>

      {/* TABLE */}
      <div className="bookings-table-wrapper">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Destination</th>
              <th>Date</th>
              <th>People</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.name}</td>
                <td>{b.destination}</td>
                <td>{b.date}</td>
                <td>{b.people}</td>

                <td>
                  <span className={`status ${b.status.toLowerCase()}`}>
                    {b.status}
                  </span>
                </td>

                <td className="actions">
                  <button
                    className="approve"
                    onClick={() => updateStatus(b.id, "Approved")}
                  >
                    Approve
                  </button>
                  <button
                    className="cancel"
                    onClick={() => updateStatus(b.id, "Cancelled")}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageBookings;
