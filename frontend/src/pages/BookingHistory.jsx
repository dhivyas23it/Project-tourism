import { useNavigate } from "react-router-dom";
import "./BookingHistory.css";

function BookingHistory() {
  const navigate = useNavigate();

  const bookings = [
    {
      id: "EV101",
      destination: "Goa Beach Escape",
      date: "12-06-2025",
      people: 2,
      amount: "₹18,000",
      status: "Confirmed"
    },
    {
      id: "EV102",
      destination: "Kerala Backwaters",
      date: "25-05-2025",
      people: 3,
      amount: "₹22,000",
      status: "Confirmed"
    }
  ];

  return (
    <div className="history-page">
      <h1>📖 Booking History</h1>
      <p>View your past trips and download invoices</p>

      <div className="history-table">
        {bookings.map((b) => (
          <div className="history-card" key={b.id}>
            <div>
              <h3>{b.destination}</h3>
              <p>Booking ID: {b.id}</p>
              <p>Date: {b.date}</p>
              <p>People: {b.people}</p>
              <p>Status: <span className="status">{b.status}</span></p>
            </div>

            <div className="history-actions">
              <p className="amount">{b.amount}</p>
              <button
                onClick={() =>
                  navigate(`/invoice/${b.id}`, { state: b })
                }
              >
                View Invoice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingHistory;
