const express = require("express");
const router = express.Router();
const { placeCODOrder } = require("../controllers/CODcontroller");

router.post("/cod", placeCODOrder);

module.exports = router;
