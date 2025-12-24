const express = require("express");
const router = express.Router();
const { getFrames, addFrame } = require("../controllers/frameController");
router.get("/", getFrames);
// router.post("/", addFrame); // optional

module.exports = router;
