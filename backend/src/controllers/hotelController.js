const Hotel = require("../models/Hotel");

exports.addHotel = async (req, res) => {
  res.json(await Hotel.create(req.body));
};

exports.getHotels = async (req, res) => {
  res.json(await Hotel.find());
};
