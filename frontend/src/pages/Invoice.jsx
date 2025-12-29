import { useLocation } from "react-router-dom";
import "./Invoice.css";

function Invoice() {
  const { state } = useLocation();

  if (!state) return <h2>No invoice data found</h2>;

  return (
    <div className="invoice-page">
      <div className="invoice-card">
        <h1>EliteVoyage</h1>
        <p className="invoice-sub">Travel Invoice</p>

        <hr />

        <p><strong>Booking ID:</strong> {state.id}</p>
        <p><strong>Destination:</strong> {state.destination}</p>
        <p><strong>Travel Date:</strong> {state.date}</p>
        <p><strong>People:</strong> {state.people}</p>

        <hr />

        <h2>Total Paid: {state.amount}</h2>

        <button onClick={() => window.print()}>
          Download Invoice
        </button>
      </div>
    </div>
  );
}

export default Invoice;
