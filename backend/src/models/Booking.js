const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  itemId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  status: String
});

module.exports = mongoose.model("Booking", bookingSchema);
