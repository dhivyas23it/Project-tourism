const router = require("express").Router();
const { addPackage, getPackages } = require("../controllers/travelController");

router.post("/", addPackage);
router.get("/", getPackages);

module.exports = router;
