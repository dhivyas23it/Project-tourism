import { useState } from "react";
import "./TripRecommendation.css";

function TripRecommendation() {
  const [form, setForm] = useState({
    budget: "",
    days: "",
    type: "",
    season: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const recommendTrip = () => {
    let recommendation = {};

    if (form.budget <= 20000 && form.type === "Adventure") {
      recommendation = {
        destination: "Goa",
        reason:
          "Perfect for adventure lovers with beaches, water sports, and nightlife within your budget.",
      };
    } else if (form.budget <= 25000 && form.type === "Relaxation") {
      recommendation = {
        destination: "Kerala",
        reason:
          "Ideal for relaxation with backwaters, houseboats, and serene nature.",
      };
    } else if (form.budget > 30000 && form.type === "Honeymoon") {
      recommendation = {
        destination: "Maldives",
        reason:
          "A luxury honeymoon destination with private beaches and resorts.",
      };
    } else {
      recommendation = {
        destination: "Ooty",
        reason:
          "A calm hill station suitable for all travel styles and budgets.",
      };
    }

    setResult(recommendation);
  };

  return (
  <div className="trip-ai-fullpage">
    <div className="trip-ai-overlay">
      <div className="trip-ai-content">
        <h1>AI Trip Planner</h1>
        <p>Smart travel recommendations tailored just for you ✨</p>

        <div className="trip-form-card">
          <input
            type="number"
            name="budget"
            placeholder="Budget (₹)"
            onChange={handleChange}
          />

          <input
            type="number"
            name="days"
            placeholder="Number of days"
            onChange={handleChange}
          />

          <select name="type" onChange={handleChange}>
            <option value="">Travel Type</option>
            <option value="Adventure">Adventure</option>
            <option value="Relaxation">Relaxation</option>
            <option value="Honeymoon">Honeymoon</option>
            <option value="Family">Family</option>
          </select>

          <select name="season" onChange={handleChange}>
            <option value="">Preferred Season</option>
            <option>Summer</option>
            <option>Winter</option>
            <option>Monsoon</option>
          </select>

          <button onClick={recommendTrip}>
            Get My Recommendation
          </button>
        </div>

        {result && (
          <div className="ai-result">
            <h2>✨ Recommended Destination</h2>
            <div className="result-card">
              <img
                src={
                  result.destination === "Goa"
                    ? "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                    : result.destination === "Kerala"
                    ? "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
                    : "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                }
                alt={result.destination}
              />
              <div>
                <h3>{result.destination}</h3>
                <p>{result.reason}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);


}

export default TripRecommendation;
