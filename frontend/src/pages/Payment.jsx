import { useState } from "react";
import { FaCreditCard, FaMobileAlt, FaUniversity } from "react-icons/fa";
import "./Payment.css";

function Payment() {
  const [method, setMethod] = useState("card");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePayment = () => {
    setLoading(true);

    // Simulate payment gateway
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2500);
  };

  if (success) {
    return (
      <div className="payment-success">
        <h1>✅ Payment Successful</h1>
        <p>Your booking has been confirmed!</p>
        <button onClick={() => window.location.href = "/"}>
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h2>Complete Your Payment</h2>

        {/* ORDER SUMMARY */}
        <div className="summary">
          <p><strong>Package:</strong> Goa Beach Escape</p>
          <p><strong>Travellers:</strong> 2</p>
          <p><strong>Total Amount:</strong> ₹18,000</p>
        </div>

        {/* PAYMENT METHODS */}
        <div className="methods">
          <div
            className={`method ${method === "card" ? "active" : ""}`}
            onClick={() => setMethod("card")}
          >
            <FaCreditCard /> Card
          </div>

          <div
            className={`method ${method === "upi" ? "active" : ""}`}
            onClick={() => setMethod("upi")}
          >
            <FaMobileAlt /> UPI
          </div>

          <div
            className={`method ${method === "net" ? "active" : ""}`}
            onClick={() => setMethod("net")}
          >
            <FaUniversity /> Net Banking
          </div>
        </div>

        {/* PAYMENT FORM */}
        {method === "card" && (
          <div className="payment-form">
            <input type="text" placeholder="Card Number" />
            <div className="row">
              <input type="text" placeholder="MM/YY" />
              <input type="text" placeholder="CVV" />
            </div>
            <input type="text" placeholder="Card Holder Name" />
          </div>
        )}

        {method === "upi" && (
          <div className="payment-form">
            <input type="text" placeholder="Enter UPI ID (eg: name@upi)" />
          </div>
        )}

        {method === "net" && (
          <div className="payment-form">
            <select>
              <option>Select Bank</option>
              <option>SBI</option>
              <option>HDFC</option>
              <option>ICICI</option>
              <option>Axis Bank</option>
            </select>
          </div>
        )}

        {/* PAY BUTTON */}
        <button
          className="pay-btn"
          onClick={handlePayment}
          disabled={loading}
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </div>
    </div>
  );
}

export default Payment;
