const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const travelRoutes = require("./routes/travelRoutes");
const itineraryRoutes = require("./routes/itineraryRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/travel", travelRoutes);
app.use("/api/itineraries", itineraryRoutes);
app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("Tourism Management Backend Running");
});

module.exports = app;
