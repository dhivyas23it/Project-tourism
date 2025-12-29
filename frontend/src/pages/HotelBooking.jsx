import { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./HotelBooking.css";

const generateCaptcha = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let captcha = "";
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
};

function HotelBooking() {
  const [captcha, setCaptcha] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (captcha !== captchaInput) {
      alert("Captcha does not match ❌");
      refreshCaptcha();
      return;
    }

    alert("Hotel booking submitted successfully ✅");
    refreshCaptcha();
  };

  return (
    <div className="hotel-booking-page">
      <div className="hotel-booking-card">
        <h1>🏨 Hotel Booking</h1>
        <p>Book your stay with comfort & luxury</p>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="City of Residence" required />
          <input type="email" placeholder="Email Address" required />

          <PhoneInput
            country="in"
            value={phone}
            onChange={setPhone}
            placeholder="Phone Number"
          />

          <PhoneInput
            country="in"
            value={whatsapp}
            onChange={setWhatsapp}
            placeholder="WhatsApp Number"
          />

          <input type="text" placeholder="Hotel Name / Destination" required />

          <div className="date-row">
            <input type="date" required />
            <input type="date" required />
          </div>

          <input type="number" min="1" placeholder="Number of Guests" required />

          <select required>
            <option value="">Select Room Type</option>
            <option>Single Room</option>
            <option>Double Room</option>
            <option>Deluxe Room</option>
            <option>Suite</option>
          </select>

          {/* CAPTCHA */}
          <div className="captcha-row">
            <span className="captcha">{captcha}</span>
            <input
              type="text"
              placeholder="Enter Captcha"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              required
            />
            <button type="button" onClick={refreshCaptcha}>
              ↻
            </button>
          </div>

          <button type="submit" className="submit-btn">
            Book Hotel
          </button>
        </form>
      </div>
    </div>
  );
}

export default HotelBooking;
