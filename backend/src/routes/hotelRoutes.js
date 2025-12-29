const router = require("express").Router();
const { addHotel, getHotels } = require("../controllers/hotelController");

router.post("/", addHotel);
router.get("/", getHotels);

module.exports = router;
