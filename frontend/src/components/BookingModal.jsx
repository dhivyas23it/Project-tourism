// import { useState, useEffect } from "react";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";
// import "../styles/BookingModal.css";

// const generateCaptcha = () => {
//   const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//   return Array.from({ length: 6 }, () =>
//     chars.charAt(Math.floor(Math.random() * chars.length))
//   ).join("");
// };

// function BookingModal({ destination, onClose }) {
//   const [captcha, setCaptcha] = useState("");
//   const [inputCaptcha, setInputCaptcha] = useState("");
//   const [whatsapp, setWhatsapp] = useState("");

//   useEffect(() => {
//     setCaptcha(generateCaptcha());
//   }, []);

//   const refreshCaptcha = () => {
//     setCaptcha(generateCaptcha());
//     setInputCaptcha("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (captcha !== inputCaptcha) {
//       alert("Captcha does not match");
//       refreshCaptcha();
//       return;
//     }

//     alert("Booking submitted successfully ✅");
//     onClose();
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-card">
//         <h2>Book Your Trip ✈️</h2>

//         <form onSubmit={handleSubmit}>
//           <input type="text" placeholder="Full Name" required />
//           <input type="text" placeholder="City of Residence" required />
//           <input type="email" placeholder="Email Address" required />

//           <PhoneInput
//             country="in"
//             value={whatsapp}
//             onChange={setWhatsapp}
//             placeholder="WhatsApp Number"
//           />

//           <input type="text" value={destination} readOnly />
//           <input type="date" required />
//           <input type="number" min="1" placeholder="No. of People" required />

//           <select required>
//             <option value="">Vacation Type</option>
//             <option>Family Trip</option>
//             <option>Honeymoon</option>
//             <option>Adventure</option>
//             <option>Solo Travel</option>
//             <option>Group Tour</option>
//           </select>

//           {/* CAPTCHA */}
//           <div className="captcha-row">
//             <span className="captcha">{captcha}</span>
//             <input
//               type="text"
//               placeholder="Enter Captcha"
//               value={inputCaptcha}
//               onChange={(e) => setInputCaptcha(e.target.value)}
//               required
//             />
//             <button type="button" onClick={refreshCaptcha}>↻</button>
//           </div>

//           <div className="modal-actions">
//             <button type="submit">Submit Booking</button>
//             <button type="button" className="cancel" onClick={onClose}>
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default BookingModal;



import { useState } from "react";
import "./BookingModal.css";

function BookingModal({ destination, onClose, onConfirm }) {
  const [captcha, setCaptcha] = useState(
    Math.random().toString(36).substring(2, 8)
  );
  const [inputCaptcha, setInputCaptcha] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputCaptcha !== captcha) {
      alert("Captcha does not match");
      setCaptcha(Math.random().toString(36).substring(2, 8));
      setInputCaptcha("");
      return;
    }

    onConfirm(); // ✅ Redirect to payment
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Book Your Trip</h2>
        <p className="destination">{destination}</p>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="City of Residence" required />
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="WhatsApp Number" required />
          <input type="date" required />
          <input type="number" placeholder="No. of People" min="1" required />

          <select required>
            <option value="">Vacation Type</option>
            <option>Family</option>
            <option>Honeymoon</option>
            <option>Adventure</option>
            <option>Solo</option>
          </select>

          {/* CAPTCHA */}
          <div className="captcha-box">
            <span className="captcha">{captcha}</span>
            <input
              type="text"
              placeholder="Enter Captcha"
              value={inputCaptcha}
              onChange={(e) => setInputCaptcha(e.target.value)}
              required
            />
          </div>

          <div className="modal-actions">
            <button type="submit" className="confirm-btn">
              Confirm Booking & Pay
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;
