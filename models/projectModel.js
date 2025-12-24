const mongoose = require("mongoose");

const blockSchema = new mongoose.Schema({
  block_order: Number,
  frame_id: { type: mongoose.Schema.Types.ObjectId, ref: "Frame" },
  config_template: {
    type: Object,
    required: true,
  },

  script_text: String,
  condition: Object,
});


const projectSchema = new mongoose.Schema({
  project_name: { type: String, required: true },
  description: String,
  blocks: [blockSchema],
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
