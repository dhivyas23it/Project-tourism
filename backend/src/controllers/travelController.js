const TravelPackage = require("../models/TravelPackage");

exports.addPackage = async (req, res) => {
  res.json(await TravelPackage.create(req.body));
};

exports.getPackages = async (req, res) => {
  res.json(await TravelPackage.find());
};
