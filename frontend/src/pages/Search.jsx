import { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./Search.css";

const generateCaptcha = () => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let captcha = "";
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
};

function Search() {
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

    if (captchaInput !== captcha) {
      alert("Captcha does not match. Try again.");
      refreshCaptcha();
      return;
    }

    alert("Enquiry submitted successfully!");
    refreshCaptcha();
  };

  return (
    <div className="search-page">
      <div className="search-form-card">
        <h1>Plan Your Dream Vacation</h1>
        <p>Fill the details and our team will contact you</p>

        <form onSubmit={handleSubmit} className="search-form">
          <div className="form-row">
            <input type="text" placeholder="Full Name" required />
            <input type="text" placeholder="City of Residence" required />
          </div>

          <div className="form-row">
            <input type="email" placeholder="Email Address" required />
            <PhoneInput
              country={"in"}
              value={phone}
              onChange={setPhone}
              inputClass="phone-input"
              placeholder="Phone Number"
            />
          </div>

          <div className="form-row">
            <PhoneInput
              country={"in"}
              value={whatsapp}
              onChange={setWhatsapp}
              inputClass="phone-input"
              placeholder="WhatsApp Number"
            />
            <input type="text" placeholder="Travel Destination" required />
          </div>

          <div className="form-row">
            <input type="date" required />
            <input type="number" min="1" placeholder="No. of People" required />
          </div>

          <select required>
            <option value="">Select Vacation Type</option>
            <option>Family Trip</option>
            <option>Honeymoon</option>
            <option>Adventure</option>
            <option>Solo Travel</option>
            <option>Group Tour</option>
          </select>

          {/* CAPTCHA */}
          <div className="captcha-box">
            <span className="captcha-code">{captcha}</span>
            <input
              type="text"
              placeholder="Enter Captcha"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              required
            />
            <button
              type="button"
              className="refresh-btn"
              onClick={refreshCaptcha}
            >
              ↻
            </button>
          </div>

          <button type="submit">Submit Enquiry</button>
        </form>
      </div>
    </div>
  );
}

export default Search;
