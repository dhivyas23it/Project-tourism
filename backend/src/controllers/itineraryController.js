const Itinerary = require("../models/Itinerary");

exports.addItinerary = async (req, res) => {
  res.json(await Itinerary.create(req.body));
};

exports.getItineraries = async (req, res) => {
  res.json(await Itinerary.find());
};
