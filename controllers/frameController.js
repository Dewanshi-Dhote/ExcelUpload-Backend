const Frame = require("../models/frameModel");

// Get all frames
exports.getFrames = async (req, res) => {
  try {
    const frames = await Frame.find();
    res.json(frames);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add frame (optional)
exports.addFrame = async (req, res) => {
  try {
    const frame = new Frame(req.body);
    await frame.save();
    res.json({ success: true, frame });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
