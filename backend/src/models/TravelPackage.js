const mongoose = require("mongoose");

const travelSchema = new mongoose.Schema({
  title: String,
  destination: String,
  price: Number,
  duration: Number
});

module.exports = mongoose.model("TravelPackage", travelSchema);
