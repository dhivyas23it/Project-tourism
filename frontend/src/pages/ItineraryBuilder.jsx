import { useState } from "react";
import "./ItineraryBuilder.css";

function ItineraryBuilder() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [style, setStyle] = useState("");
  const [plan, setPlan] = useState([]);

  const generateItinerary = () => {
    if (!destination || !style) {
      alert("Please select all fields");
      return;
    }

    const itinerary = [];

    for (let i = 1; i <= days; i++) {
      itinerary.push({
        day: i,
        title: `Day ${i} in ${destination}`,
        activity:
          style === "Relaxation"
            ? "Leisure time, beach walk, spa & sunset views"
            : style === "Adventure"
            ? "Trekking, water sports & local exploration"
            : "City tour, cultural spots & shopping"
      });
    }

    setPlan(itinerary);
  };

  return (
  <div className="itinerary-bg">
    <div className="itinerary-overlay">
      <div className="itinerary-container">
        <h1>🧭 Build Your Itinerary</h1>
        <p className="subtitle">
          Get a personalized day-by-day travel plan instantly
        </p>

        {/* FORM CARD */}
        <div className="itinerary-form-card">
          <select onChange={(e) => setDestination(e.target.value)}>
            <option value="">Select Destination</option>
            <option>Goa</option>
            <option>Kerala</option>
            <option>Manali</option>
          </select>

          <input
            type="number"
            min="1"
            max="15"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            placeholder="Number of days"
          />

          <select onChange={(e) => setStyle(e.target.value)}>
            <option value="">Travel Style</option>
            <option>Relaxation</option>
            <option>Adventure</option>
            <option>Family</option>
          </select>

          <button onClick={generateItinerary}>
            Generate Itinerary
          </button>
        </div>

        {/* RESULTS */}
        {plan.length > 0 && (
          <div className="itinerary-results">
            {plan.map((item) => (
              <div className="day-card" key={item.day}>
                <h3>{item.title}</h3>
                <p>{item.activity}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

}

export default ItineraryBuilder;
