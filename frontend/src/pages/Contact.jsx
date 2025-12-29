import { useState } from "react";
import "./Contact.css";

const offices = [
  {
    city: "Coimbatore",
    address: `2nd Floor, Diwan Bahadur Road,
Above Khadim Showroom, DB Road Signal,
R S Puram West, Coimbatore,
Tamil Nadu, India – 641002.`,
    phone: "+91 9876543210",
    email: "coimbatore@elitevoyage.com",
    map: "https://www.google.com/maps?q=RS+Puram+Coimbatore&output=embed"
  },
  {
    city: "Chennai",
    address: `3rd Floor, Anna Salai,
Near Mount Road Metro,
Chennai, Tamil Nadu – 600002.`,
    phone: "+91 9123456780",
    email: "chennai@elitevoyage.com",
    map: "https://www.google.com/maps?q=Anna+Salai+Chennai&output=embed"
  },
  {
    city: "Madurai",
    address: `1st Floor, KK Nagar,
Near Mattuthavani Bus Stand,
Madurai, Tamil Nadu – 625020.`,
    phone: "+91 9988776655",
    email: "madurai@elitevoyage.com",
    map: "https://www.google.com/maps?q=KK+Nagar+Madurai&output=embed"
  },
  {
    city: "Vellore",
    address: `2nd Floor, Katpadi Road,
Near VIT University,
Vellore, Tamil Nadu – 632014.`,
    phone: "+91 8899776655",
    email: "vellore@elitevoyage.com",
    map: "https://www.google.com/maps?q=Katpadi+Vellore&output=embed"
  }
];

function Contact() {
  const [activeOffice, setActiveOffice] = useState(null);

  return (
  <div className="contact-page">
    <h1>📞 Contact EliteVoyage</h1>
    <p>Select a city to view office details</p>

    <div className="office-list">
      {offices.map((office, index) => (
        <div className="office-horizontal-card" key={index}>
          {/* LEFT: DETAILS */}
          <div className="office-info">
            <h2>{office.city}</h2>

            <p className="address">{office.address}</p>
            <p><strong>📱</strong> {office.phone}</p>
            <p><strong>✉️</strong> {office.email}</p>
          </div>

          {/* RIGHT: MAP */}
          <div className="office-map">
            <iframe
              src={office.map}
              loading="lazy"
              title={office.city}
            ></iframe>
          </div>
        </div>
      ))}
    </div>
  </div>
);

}

export default Contact;
