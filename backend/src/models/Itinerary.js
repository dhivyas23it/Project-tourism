const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema({
  destination: String,
  days: Number,
  activities: [String]
});

module.exports = mongoose.model("Itinerary", itinerarySchema);
