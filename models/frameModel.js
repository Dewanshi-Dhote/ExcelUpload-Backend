const mongoose = require("mongoose");

const frameSchema = new mongoose.Schema({
  frame_id: Number,
  frame_type: String,
  frame_name: String,
  config_template: Object,
  file_path: String,
  instructions: String,
}, { timestamps: true });

module.exports = mongoose.model("Frame", frameSchema);
