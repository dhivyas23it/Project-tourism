import { useNavigate } from "react-router-dom";
import "./Visa.css";

function Visa() {
  const navigate = useNavigate();

  const visaData = [
    {
      country: "USA",
      type: "Tourist Visa (B2)",
      duration: "6 Months",
      processing: "15–30 days",
      documents: [
        "Valid Passport",
        "Photographs",
        "Bank Statement",
        "Invitation / Travel Itinerary",
        "Employment Proof"
      ]
    },
    {
      country: "UK",
      type: "Standard Visitor Visa",
      duration: "6 Months",
      processing: "10–15 days",
      documents: [
        "Passport",
        "Financial Proof",
        "Travel Plan",
        "Accommodation Proof"
      ]
    },
    {
      country: "Schengen (Europe)",
      type: "Tourist Visa",
      duration: "90 Days",
      processing: "15 days",
      documents: [
        "Passport",
        "Travel Insurance",
        "Hotel Booking",
        "Flight Tickets",
        "Bank Statement"
      ]
    },
    {
      country: "Australia",
      type: "Visitor Visa (Subclass 600)",
      duration: "3–12 Months",
      processing: "20–25 days",
      documents: [
        "Passport",
        "Photograph",
        "Financial Proof",
        "Travel History"
      ]
    }
  ];

  return (
    <div className="visa-page">
      <h1>Visa Application Information</h1>
      <p className="subtitle">
        Complete guidance for tourist visa applications
      </p>

      <div className="visa-grid">
        {visaData.map((visa, index) => (
          <div className="visa-card" key={index}>
            <h2>{visa.country}</h2>

            <p>
              <strong>Visa Type:</strong> {visa.type}
            </p>
            <p>
              <strong>Stay Duration:</strong> {visa.duration}
            </p>
            <p>
              <strong>Processing Time:</strong> {visa.processing}
            </p>

            <h4>Required Documents:</h4>
            <ul>
              {visa.documents.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>

            {/* ✅ THIS IS THE FIX */}
            <button
  type="button"
  className="apply-btn"
  onClick={() => navigate("/apply-visa/${visa.country}")}
>
  Apply with EliteVoyage
</button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Visa;
